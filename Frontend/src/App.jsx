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
import SocialFloatBar from "./components/SocialFloatBar/SocialFloatBar";
import ProtectedRoute from "./components/Admin/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import Home from "./pages/Home/Home";
import Services from "./pages/Services/Services";
import ServiceDetail from "./pages/ServiceDetail/ServiceDetail";
import About from "./pages/About/About";
import Blog from "./pages/Blog/Blog";
import BlogPost from "./pages/BlogPost/BlogPost";
import Contact from "./pages/Contact/Contact";
import BrandDetail from "./pages/BrandDetail/BrandDetail";
import AdminLogin from "./pages/Admin/AdminLogin/AdminLogin";
import AdminDashboard from "./pages/Admin/AdminDashboard/AdminDashboard";
import AdminPostEditor from "./pages/Admin/AdminPostEditor/AdminPostEditor";
import "./styles/global.css";

function AppShell() {
  const navigate = useNavigate();
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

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
      {!isAdminRoute && <Navbar navigate={navigate} />}
      <Routes>
        <Route path="/" element={<Home navigate={navigate} />} />
        <Route path="/services" element={<Services navigate={navigate} />} />
        <Route path="/services/:slug" element={<ServiceDetail navigate={navigate} />} />
        <Route path="/about" element={<About navigate={navigate} />} />
        <Route path="/blog" element={<Blog navigate={navigate} />} />
        <Route path="/blog/:slug" element={<BlogPost navigate={navigate} />} />
        <Route path="/contact" element={<Contact navigate={navigate} />} />
        <Route path="/brands/:slug" element={<BrandDetail navigate={navigate} />} />

        {/* Admin — password-gated via ProtectedRoute + the server session cookie */}
        <Route path="/admin/login" element={<AdminLogin navigate={navigate} />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute navigate={navigate}>
              <AdminDashboard navigate={navigate} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/posts/new"
          element={
            <ProtectedRoute navigate={navigate}>
              <AdminPostEditor navigate={navigate} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/posts/:slug/edit"
          element={
            <ProtectedRoute navigate={navigate}>
              <AdminPostEditor navigate={navigate} />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Home navigate={navigate} />} />
      </Routes>
      {!isAdminRoute && <Footer navigate={navigate} />}
      {!isAdminRoute && <SocialFloatBar />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </BrowserRouter>
  );
}