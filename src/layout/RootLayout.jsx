import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import Footer from "../common/Footer";
import Navber from "../common/Navber";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
};

const RootLayout = () => (
  <>
    <ScrollToTop />
    <Navber />
    <main>
      <Outlet />
    </main>
    <Footer />
  </>
);

export default RootLayout;
