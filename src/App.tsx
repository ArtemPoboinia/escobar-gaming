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
