import Navbar from "./Navbar";
import Footer from "./Footer";
import { useLocation } from "react-router-dom";

const PublicLayout = ({ children }) => {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      <main id="main-content">{children}</main>
      {pathname === "/" && <Footer />}
    </div>
  );
};

export default PublicLayout;
