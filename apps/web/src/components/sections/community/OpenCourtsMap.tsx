import { useEffect, useRef, useState } from "react";
import styles from "./OpenCourtsMap.module.css";

type Coordinates = [number, number];

type YandexMap = {
  addChild: (child: unknown) => void;
  destroy: () => void;
  setLocation: (location: { center: Coordinates; duration: number }) => void;
};

type YandexMapsApi = {
  ready: Promise<void>;
  YMap: new (
    container: HTMLElement,
    options: { location: { center: Coordinates; zoom: number } },
  ) => YandexMap;
  YMapDefaultSchemeLayer: new () => unknown;
  YMapDefaultFeaturesLayer: new () => unknown;
  YMapMarker: new (
    options: { coordinates: Coordinates },
    element: HTMLElement,
  ) => unknown;
};

declare global {
  interface Window {
    ymaps3?: YandexMapsApi;
  }
}

type CourtLocation = {
  name: string;
  coordinates: Coordinates;
};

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
];

const mapCenter: Coordinates = [
  (Math.min(...locations.map(({ coordinates }) => coordinates[0])) +
    Math.max(...locations.map(({ coordinates }) => coordinates[0]))) /
    2,
  (Math.min(...locations.map(({ coordinates }) => coordinates[1])) +
    Math.max(...locations.map(({ coordinates }) => coordinates[1]))) /
    2,
];

const zoomByWidth = {
  from360: 8,
  from390: 8,
  from768: 9,
  from1024: 10,
  from1440: 10,
};

function getMapZoom() {
  if (window.matchMedia("(min-width: 1440px)").matches) {
    return zoomByWidth.from1440;
  }
  if (window.matchMedia("(min-width: 1024px)").matches) {
    return zoomByWidth.from1024;
  }
  if (window.matchMedia("(min-width: 768px)").matches) {
    return zoomByWidth.from768;
  }
  if (window.matchMedia("(min-width: 390px)").matches) {
    return zoomByWidth.from390;
  }
  return zoomByWidth.from360;
}

let apiPromise: Promise<YandexMapsApi> | undefined;

function loadYandexMapsApi(apiKey: string): Promise<YandexMapsApi> {
  if (window.ymaps3) {
    return window.ymaps3.ready.then(() => window.ymaps3!);
  }

  if (!apiPromise) {
    const request = new Promise<YandexMapsApi>((resolve, reject) => {
      const script = document.createElement("script");
      const parameters = new URLSearchParams({
        apikey: apiKey,
        lang: "ru_RU",
      });

      script.src = `https://api-maps.yandex.ru/v3/?${parameters.toString()}`;
      script.async = true;
      script.onload = () => {
        const api = window.ymaps3;
        if (!api) {
          reject(new Error("Yandex Maps API не загрузился"));
          return;
        }

        api.ready.then(() => resolve(api), reject);
      };
      script.onerror = () =>
        reject(
          new Error(
            "Браузер не смог загрузить скрипт Яндекс Карт. Запрос мог быть заблокирован сетью, расширением браузера или настройками API-ключа.",
          ),
        );
      document.head.append(script);
    });

    apiPromise = request.catch((error: unknown) => {
      apiPromise = undefined;
      throw error;
    });
  }

  return apiPromise;
}

function createLocationInfo(
  location: CourtLocation,
  index: number,
  onClose: () => void,
): HTMLDivElement {
  const info = document.createElement("div");
  info.className = styles.locationInfo;
  info.setAttribute("role", "dialog");
  info.setAttribute("aria-label", `Информация: площадка ${index + 1}`);

  const closeButton = document.createElement("button");
  closeButton.className = styles.closeInfo;
  closeButton.type = "button";
  closeButton.setAttribute("aria-label", "Закрыть информацию о площадке");
  closeButton.textContent = "×";
  closeButton.addEventListener("click", onClose);

  const label = document.createElement("p");
  label.className = styles.locationLabel;
  label.textContent = `Площадка ${index + 1}`;

  const name = document.createElement("h3");
  name.className = styles.locationName;
  name.textContent = location.name;

  const link = document.createElement("a");
  link.className = styles.mapLink;
  link.href = `https://yandex.ru/maps/?text=${encodeURIComponent(location.name)}`;
  link.target = "_blank";
  link.rel = "noreferrer";
  link.textContent = "Открыть в Яндекс Картах";

  info.append(closeButton, label, name, link);
  return info;
}

function LocationInfo({
  location,
  index,
  onClose,
}: {
  location: CourtLocation;
  index: number;
  onClose: () => void;
}) {
  return (
    <aside
      className={styles.locationInfo}
      role="dialog"
      aria-label={`Информация: площадка ${index + 1}`}
      aria-live="polite"
    >
      <button
        className={styles.closeInfo}
        type="button"
        aria-label="Закрыть информацию о площадке"
        onClick={onClose}
      >
        ×
      </button>
      <p className={styles.locationLabel}>Площадка {index + 1}</p>
      <h3 className={styles.locationName}>{location.name}</h3>
      <a
        className={styles.mapLink}
        href={`https://yandex.ru/maps/?text=${encodeURIComponent(location.name)}`}
        target="_blank"
        rel="noreferrer"
      >
        Открыть в Яндекс Картах
      </a>
    </aside>
  );
}

function OpenCourtsMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<YandexMap | null>(null);
  const markerElementsRef = useRef<HTMLDivElement[]>([]);
  const selectedLocationRef = useRef<CourtLocation | null>(null);
  const apiKey = import.meta.env.VITE_YANDEX_MAPS_API_KEY;
  const [loadError, setLoadError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [useEmbedFallback, setUseEmbedFallback] = useState(!apiKey);
  const [selectedLocation, setSelectedLocation] =
    useState<CourtLocation | null>(null);
  const selectedCoordinates = selectedLocation?.coordinates ?? mapCenter;
  const embedParameters = new URLSearchParams({
    ll: `${selectedCoordinates[0]},${selectedCoordinates[1]}`,
    z: String(getMapZoom()),
    l: "map",
    pt: locations
      .map(({ coordinates }) => `${coordinates[0]},${coordinates[1]},pm2rdm`)
      .join("~"),
  });

  function selectLocation(location: CourtLocation, index: number) {
    selectedLocationRef.current = location;
    setSelectedLocation(location);
    mapRef.current?.setLocation({
      center: location.coordinates,
      duration: 500,
    });
    markerElementsRef.current.forEach((element, markerIndex) => {
      const isSelected = markerIndex === index;
      element.classList.toggle(styles.markerSelected, isSelected);
      element
        .querySelector("button")
        ?.setAttribute("aria-pressed", String(isSelected));
      const currentInfo = element.querySelector(`.${styles.locationInfo}`);
      if (isSelected && !currentInfo) {
        element.append(createLocationInfo(location, index, clearSelection));
      } else if (!isSelected) {
        currentInfo?.remove();
      }
    });
  }

  function clearSelection() {
    selectedLocationRef.current = null;
    setSelectedLocation(null);
    markerElementsRef.current.forEach((element) => {
      element.classList.remove(styles.markerSelected);
      element.querySelector("button")?.setAttribute("aria-pressed", "false");
      element.querySelector(`.${styles.locationInfo}`)?.remove();
    });
  }

  useEffect(() => {
    if (!apiKey) {
      return;
    }

    let isMounted = true;
    let map: YandexMap | undefined;
    const container = containerRef.current;

    if (!container) {
      return;
    }

    loadYandexMapsApi(apiKey)
      .then((api) => {
        if (!isMounted) {
          return;
        }

        setUseEmbedFallback(false);
        map = new api.YMap(container, {
          location: { center: mapCenter, zoom: getMapZoom() },
        });
        mapRef.current = map;
        map.addChild(new api.YMapDefaultSchemeLayer());
        map.addChild(new api.YMapDefaultFeaturesLayer());
        if (selectedLocationRef.current) {
          map.setLocation({
            center: selectedLocationRef.current.coordinates,
            duration: 500,
          });
        }
        markerElementsRef.current = [];

        locations.forEach((location, index) => {
          const markerWrapper = document.createElement("div");
          markerWrapper.className = styles.markerWrapper;
          const markerElement = document.createElement("button");
          markerElement.type = "button";
          markerElement.className = styles.marker;
          markerElement.textContent = String(index + 1);
          markerElement.title = location.name;
          markerElement.setAttribute(
            "aria-label",
            `Площадка ${index + 1}: ${location.name}`,
          );
          markerElement.setAttribute(
            "aria-pressed",
            String(selectedLocationRef.current === location),
          );
          if (selectedLocationRef.current === location) {
            markerWrapper.classList.add(styles.markerSelected);
            markerWrapper.append(
              createLocationInfo(location, index, clearSelection),
            );
          }
          markerWrapper.append(markerElement);
          markerElementsRef.current.push(markerWrapper);
          markerElement.addEventListener("click", () =>
            selectLocation(location, index),
          );

          map?.addChild(
            new api.YMapMarker(
              { coordinates: location.coordinates },
              markerWrapper,
            ),
          );
        });
      })
      .catch((error: unknown) => {
        if (isMounted) {
          console.error("Не удалось инициализировать карту Яндекс", error);
          const isScriptLoadError =
            error instanceof Error &&
            error.message.startsWith("Браузер не смог загрузить скрипт");

          setLoadError(
            isScriptLoadError
              ? "Не загрузился скрипт Яндекс Карт. Проверьте доступ к api-maps.yandex.ru, блокировщик браузера и разрешённые домены ключа (localhost и 127.0.0.1 для разработки)."
              : "Яндекс Картам не удалось запуститься. Проверьте, что ключ выдан для JavaScript API и разрешает домен текущего сайта.",
          );
          setUseEmbedFallback(true);
        }
      });

    return () => {
      isMounted = false;
      mapRef.current = null;
      map?.destroy();
      markerElementsRef.current = [];
    };
  }, [apiKey, retryCount]);

  return (
    <>
      <div className={styles.container}>
        {useEmbedFallback && selectedLocation && (
          <div className={styles.embedInfoAnchor}>
            <LocationInfo
              location={selectedLocation}
              index={locations.indexOf(selectedLocation)}
              onClose={clearSelection}
            />
          </div>
        )}
        {loadError && useEmbedFallback && (
          <div className={styles.message} role="alert">
            <p>{loadError} Показана встроенная карта.</p>
            <button
              className={styles.retry}
              type="button"
              onClick={() => {
                setLoadError("");
                setUseEmbedFallback(false);
                setRetryCount((count) => count + 1);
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
        {locations.map((location, index) => (
          <li key={location.name}>
            <button
              className={styles.legendItem}
              type="button"
              aria-pressed={selectedLocation === location}
              onClick={() => selectLocation(location, index)}
            >
              <span className={styles.legendNumber} aria-hidden="true">
                {index + 1}
              </span>
              <span>{location.name}</span>
            </button>
          </li>
        ))}
      </ol>
    </>
  );
}

export default OpenCourtsMap;
