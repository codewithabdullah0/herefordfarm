
import Navbar from './Components/Navbar';
import Home from './Components/Home';
import Footer from './Components/Footer';
import ScrollToTop from './Components/ScrollToTop'

import { BrowserRouter, Route, Routes } from "react-router-dom";
import About from './Components/About';
import Gallery from './Components/Gallery';
import Contact from './Components/Contact';





function App() {
  return (
    <div >
      <BrowserRouter>
        <ScrollToTop></ScrollToTop>

        <Navbar></Navbar>
        <Routes>

          <Route path='/' element={<Home></Home>} />
          <Route path='/about' element={<About></About>} />
          <Route path='/gallery' element={<Gallery></Gallery>} />
          <Route path='/contact-us' element={<Contact></Contact>} />



        </Routes>

        <Footer></Footer>
      </BrowserRouter>
    </div>
  );
}

export default App;
