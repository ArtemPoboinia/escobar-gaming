import { useEffect, useRef, useState } from "react"
import styles from "./OpenCourtsMap.module.css"

type Coordinates = [number, number]

type YandexMap = {
  addChild: (child: unknown) => void
  destroy: () => void
}

type YandexMapsApi = {
  ready: Promise<void>
  YMap: new (
    container: HTMLElement,
    options: { location: { center: Coordinates; zoom: number } },
  ) => YandexMap
  YMapDefaultSchemeLayer: new () => unknown
  YMapDefaultFeaturesLayer: new () => unknown
  YMapMarker: new (
    options: { coordinates: Coordinates },
    element: HTMLElement,
  ) => unknown
}

declare global {
  interface Window {
    ymaps3?: YandexMapsApi
  }
}

type CourtLocation = {
  name: string
  coordinates: Coordinates
}

const locations: CourtLocation[] = [
  {
    name: "Санкт-Петербургский проспект, 8/9АБ",
    coordinates: [29.922566, 59.877646],
  },
  {
    name: "Пушкин, Кузьминское шоссе, 66Д",
    coordinates: [30.380596, 59.731989],
  },
  {
    name: "Славянка, Муромская улица, 2",
    coordinates: [30.474143, 59.733888],
  },
]

const mapCenter: Coordinates = [
  (Math.min(...locations.map(({ coordinates }) => coordinates[0])) +
    Math.max(...locations.map(({ coordinates }) => coordinates[0]))) /
    2,
  (Math.min(...locations.map(({ coordinates }) => coordinates[1])) +
    Math.max(...locations.map(({ coordinates }) => coordinates[1]))) /
    2,
]

let apiPromise: Promise<YandexMapsApi> | undefined

function loadYandexMapsApi(apiKey: string): Promise<YandexMapsApi> {
  if (window.ymaps3) {
    return window.ymaps3.ready.then(() => window.ymaps3!)
  }

  if (!apiPromise) {
    const request = new Promise<YandexMapsApi>((resolve, reject) => {
      const script = document.createElement("script")
      const parameters = new URLSearchParams({
        apikey: apiKey,
        lang: "ru_RU",
      })

      script.src = `https://api-maps.yandex.ru/v3/?${parameters.toString()}`
      script.async = true
      script.onload = () => {
        const api = window.ymaps3
        if (!api) {
          reject(new Error("Yandex Maps API не загрузился"))
          return
        }

        api.ready.then(() => resolve(api), reject)
      }
      script.onerror = () =>
        reject(
          new Error(
            "Браузер не смог загрузить скрипт Яндекс Карт. Запрос мог быть заблокирован сетью, расширением браузера или настройками API-ключа.",
          ),
        )
      document.head.append(script)
    })

    apiPromise = request.catch((error: unknown) => {
      apiPromise = undefined
      throw error
    })
  }

  return apiPromise
}

function OpenCourtsMap() {
  const containerRef = useRef<HTMLDivElement>(null)
  const apiKey = import.meta.env.VITE_YANDEX_MAPS_API_KEY
  const [loadError, setLoadError] = useState("")
  const [retryCount, setRetryCount] = useState(0)
  const [useEmbedFallback, setUseEmbedFallback] = useState(!apiKey)
  const embedParameters = new URLSearchParams({
    ll: `${mapCenter[0]},${mapCenter[1]}`,
    z: "9",
    l: "map",
    pt: locations
      .map(
        ({ coordinates }) =>
          `${coordinates[0]},${coordinates[1]},pm2rdm`,
      )
      .join("~"),
  })

  useEffect(() => {
    if (!apiKey) {
      return
    }

    let isMounted = true
    let map: YandexMap | undefined
    const container = containerRef.current

    if (!container) {
      return
    }

    loadYandexMapsApi(apiKey)
      .then((api) => {
        if (!isMounted) {
          return
        }

        setUseEmbedFallback(false)
        map = new api.YMap(container, {
          location: { center: mapCenter, zoom: 9 },
        })
        map.addChild(new api.YMapDefaultSchemeLayer())
        map.addChild(new api.YMapDefaultFeaturesLayer())

        locations.forEach(({ name, coordinates }, index) => {
          const markerElement = document.createElement("div")
          markerElement.className = styles.marker
          markerElement.textContent = String(index + 1)
          markerElement.title = name
          markerElement.setAttribute("aria-label", name)

          map?.addChild(
            new api.YMapMarker({ coordinates }, markerElement),
          )
        })
      })
      .catch((error: unknown) => {
        if (isMounted) {
          console.error("Не удалось инициализировать карту Яндекс", error)
          const isScriptLoadError =
            error instanceof Error &&
            error.message.startsWith("Браузер не смог загрузить скрипт")

          setLoadError(
            isScriptLoadError
              ? "Не загрузился скрипт Яндекс Карт. Проверьте доступ к api-maps.yandex.ru, блокировщик браузера и разрешённые домены ключа (localhost и 127.0.0.1 для разработки)."
              : "Яндекс Картам не удалось запуститься. Проверьте, что ключ выдан для JavaScript API и разрешает домен текущего сайта.",
          )
          setUseEmbedFallback(true)
        }
      })

    return () => {
      isMounted = false
      map?.destroy()
    }
  }, [apiKey, retryCount])

  return (
    <>
      <div className={styles.container}>
        {loadError && useEmbedFallback && (
          <div className={styles.message} role="alert">
            <p>{loadError} Показана встроенная карта.</p>
            <button
              className={styles.retry}
              type="button"
              onClick={() => {
                setLoadError("")
                setUseEmbedFallback(false)
                setRetryCount((count) => count + 1)
              }}
            >
              Повторить загрузку API
            </button>
          </div>
        )}
        {useEmbedFallback ? (
          <iframe
            className={styles.map}
            src={`https://yandex.ru/map-widget/v1/?${embedParameters.toString()}`}
            title="Карта открытых площадок Escobar Gaming"
            loading="lazy"
            allowFullScreen
          />
        ) : (
          <div
            ref={containerRef}
            className={styles.map}
            aria-label="Карта открытых площадок Escobar Gaming"
          />
        )}
      </div>
      <ol className={styles.legend} aria-label="Адреса площадок на карте">
        {locations.map(({ name }, index) => (
          <li className={styles.legendItem} key={name}>
            <span className={styles.legendNumber} aria-hidden="true">
              {index + 1}
            </span>
            <span>{name}</span>
          </li>
        ))}
      </ol>
    </>
  )
}

export default OpenCourtsMap
