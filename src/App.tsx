import Catalog from './components/Catalog'
import Contacts from './components/Contacts'
import Footer from './components/Footer'
import Gallery from './components/Gallery'
import Header from './components/Header'
import News from './components/News'
import OpenCourts from './components/OpenCourts'
import Reviews from './components/Reviews'
import Tournaments from './components/Tournaments'

function App() {
  return (
    <>
      <Header />
      <main>
        <Catalog />
        <News />
        <Tournaments />
        <OpenCourts />
        <Gallery />
        <Reviews />
        <Contacts />
      </main>
      <Footer />
    </>
  )
}

export default App
