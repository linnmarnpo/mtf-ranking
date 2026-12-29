import { NavLink } from "react-router-dom";
import logoMtf from "../../assets/logo-mtf.jpg";
import { ChevronDown, Globe, Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "HOME", path: "/" },
  { label: "EVENTS", path: "/events" },
  { label: "COURTS", path: "/courts" },
  { label: "COACHES", path: "/coaches" },
  { label: "BOOK NOW", path: "/book" },
  { label: "RANKINGS", path: "/rankings" },
  { label: "ABOUT US", path: "/about" },
  { label: "CONTACT US", path: "/contact" },
];

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="relative z-10 w-full h-17.5 bg-brand flex items-center">
      <div className="w-full max-w-7xl mx-auto px-4 xl:px-6 flex items-center justify-between gap-3 xl:gap-6">
        {/* Left: Logo + Nav Links */}
        <div className="flex items-center gap-3 xl:gap-6 min-w-0">
          <NavLink
            to="/"
            end
            className="w-11 h-11 rounded-full border-2 border-white bg-white overflow-hidden shrink-0"
          >
            <img
              src={logoMtf}
              alt="MTF"
              className="w-full h-full object-contain"
            />
          </NavLink>

          <nav
            className="hidden xl:flex items-center gap-0.5 xl:gap-1"
            aria-label="Main Navigation"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  [
                    "px-2 py-2 xl:px-3.5 xl:py-2.5 rounded-lg text-[12px] xl:text-[15px] tracking-[0.02em] xl:tracking-[0.04em] whitespace-nowrap transition-colors duration-200",
                    isActive
                      ? "bg-active-bg text-active-text font-semibold"
                      : "text-ink font-medium hover:bg-white/20",
                  ].join(" ")
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Right: Language + Auth */}
        <div className="hidden xl:flex items-center gap-2 xl:gap-4 shrink-0">
          <button
            type="button"
            aria-label="Switch Language"
            className="flex items-center gap-1.5 bg-white text-ink rounded-lg px-2.5 py-2 xl:px-3.5 xl:py-2.5 text-[12px] xl:text-[14px] font-semibold whitespace-nowrap cursor-pointer hover:bg-white/90 transition-colors"
          >
            <Globe size={15} className="text-accent-sky shrink-0" />
            <span>EN</span>
            <ChevronDown size={14} />
          </button>

          <NavLink
            to="/login"
            className="text-white text-[12px] xl:text-[14px] font-semibold tracking-[0.03em] whitespace-nowrap px-1.5 hover:opacity-85 transition-opacity"
          >
            LOGIN
          </NavLink>

          <NavLink
            to="/signup"
            className="bg-brand-dark text-white text-[12px] xl:text-[14px] font-semibold tracking-[0.03em] whitespace-nowrap border border-white/70 rounded-lg px-2.5 py-2 xl:px-4 xl:py-2.5 hover:bg-brand-dark/90 transition-colors"
          >
            SIGN UP
          </NavLink>
        </div>
        <button type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen} aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
          className="xl:hidden flex size-10 cursor-pointer items-center justify-center rounded-lg bg-white/80 text-ink">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {menuOpen && (
        <nav id="mobile-navigation" aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full grid gap-1 border-t border-white/25 bg-brand px-4 py-3 shadow-lg xl:hidden">
          {[...navLinks, { label: "LOGIN", path: "/login" }, { label: "SIGN UP", path: "/signup" }].map((link) => (
            <NavLink key={link.path} to={link.path} end={link.path === "/"} onClick={() => setMenuOpen(false)}
              className={({ isActive }) => `rounded-lg px-3 py-2 text-sm font-semibold text-ink ${isActive ? "bg-active-bg" : "hover:bg-white/20"}`}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
};
