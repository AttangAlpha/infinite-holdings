import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  useLocation,
} from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home/Home";
import Services from "./pages/Services/Services";
import ServiceDetail from "./pages/ServiceDetail/ServiceDetail";
import About from "./pages/About/About";
import Blog from "./pages/Blog/Blog";
import Contact from "./pages/Contact/Contact";
import BrandDetail from "./pages/BrandDetail/BrandDetail";
import "./styles/global.css";

function AppShell() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);

  return (
    <>
      <Navbar navigate={navigate} />
      <Routes>
        <Route path="/" element={<Home navigate={navigate} />} />
        <Route path="/services" element={<Services navigate={navigate} />} />
        <Route path="/services/:slug" element={<ServiceDetail navigate={navigate} />} />
        <Route path="/about" element={<About navigate={navigate} />} />
        <Route path="/blog" element={<Blog navigate={navigate} />} />
        <Route path="/contact" element={<Contact navigate={navigate} />} />
        <Route path="/brands/:slug" element={<BrandDetail navigate={navigate} />} />
        <Route path="*" element={<Home navigate={navigate} />} />
      </Routes>
      <Footer navigate={navigate} />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}