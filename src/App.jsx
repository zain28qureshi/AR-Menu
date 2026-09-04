import styles from "./App.module.css";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/home/home";
import About from "./pages/about/about";
import Contact from "./pages/contact/contact";
import Menu from "./pages/menu/menu";
import Navbar from "./components/navbar/navbar";
import Reservation from "./pages/reservtaion/reservation";
import Footer from "./components/footer/footer";
import ReservationCTA from "./components/reservationCTA/reservationCTA";
import ScrollToTop from "./components/scrolltotop";

const App = () => {
  return (
    <>
      <ScrollToTop />
      <div className={styles.parent}>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/reservation" element={<Reservation />} />
        </Routes>
        <Footer />
      </div>
    </>
  );
};
export default App;