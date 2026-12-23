import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router";
import Container from "../container/Container";
import Navberdata from "../data/navdata";
import Logo from "./Logo";

const linkClass = ({ isActive }) =>
  `border-b-2 py-1 text-[15px] font-medium transition-colors duration-150 ${
    isActive ? "border-cyan text-ink" : "border-transparent text-body hover:text-ink"
  }`;

const Navber = () => {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);

  // Close the mobile menu on an outside click or Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => !navRef.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header ref={navRef} className="sticky top-0 z-40 border-b border-line bg-white">
      <Container className="flex h-18 items-center justify-between">
        <Link to="/" className="text-ink" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {Navberdata.navlist.map((item) => (
            <NavLink key={item.id} to={item.url} className={linkClass}>
              {item.title}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="-mr-2 grid size-11 place-items-center rounded-lg text-ink lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
        </button>
      </Container>

      {open && (
        <nav aria-label="Mobile" className="absolute inset-x-0 top-full border-b border-line bg-white lg:hidden">
          <Container className="flex flex-col py-3">
            {Navberdata.navlist.map((item) => (
              <NavLink
                key={item.id}
                to={item.url}
                onClick={() => setOpen(false)}
                className={({ isActive }) => `py-3 text-lg font-medium ${isActive ? "text-deep" : "text-ink"}`}
              >
                {item.title}
              </NavLink>
            ))}
          </Container>
        </nav>
      )}
    </header>
  );
};

export default Navber;
