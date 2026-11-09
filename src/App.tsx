import { useEffect } from "react"
import styles from "./App.module.css"
import Footer from "./components/layout/Footer"
import Header from "./components/layout/Header"
import Catalog from "./components/sections/commerce/Catalog"
import CurrentPromotions from "./components/sections/commerce/CurrentPromotions"
import PcConfigurations from "./components/sections/commerce/PcConfigurations"
import News from "./components/sections/community/News"
import OpenCourts from "./components/sections/community/OpenCourts"
import Tournaments from "./components/sections/community/Tournaments"
import Contacts from "./components/sections/content/Contacts"
import Gallery from "./components/sections/content/Gallery"
import Reviews from "./components/sections/content/Reviews"

function App() {
  useEffect(() => {
    const root = document.documentElement
    let frame = 0

    const updateBackgroundPosition = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const scrollableHeight = root.scrollHeight - window.innerHeight
        const progress =
          scrollableHeight > 0
            ? Math.min(window.scrollY / scrollableHeight, 1)
            : 0

        root.style.setProperty(
          "--page-scroll-progress",
          `${Math.round(progress * 100)}%`,
        )
      })
    }

    updateBackgroundPosition()
    window.addEventListener("scroll", updateBackgroundPosition, {
      passive: true,
    })
    window.addEventListener("resize", updateBackgroundPosition)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", updateBackgroundPosition)
      window.removeEventListener("resize", updateBackgroundPosition)
      root.style.removeProperty("--page-scroll-progress")
    }
  }, [])

  return (
    <>
      <Header />
      <main className={styles.main}>
        <News />
        <Catalog />
        <CurrentPromotions />
        <PcConfigurations />
        <Tournaments />
        <OpenCourts />
        <Gallery />
        <Reviews />
        <Contacts />
      </main>
      <Footer />
    </>
  );
}

export default App;
