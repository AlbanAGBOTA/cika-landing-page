import { useState, useEffect } from "react";
import { FaGlobe, FaBars, FaTimes } from "react-icons/fa";
import Button from "../Button/Button";
import logo from "../../../assets/cikalogos.png";
import { useLanguage } from "../../../context/useLanguage";
import "./Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 🔒 Bloquer scroll quand menu ouvert
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
        <div className="header__container">

          {/* LEFT */}
          <div className="header__left">

            <a href="#home"><img src={logo} alt="Logo CIKA" className="header__logo" /></a>

            {/* ✅ MENU DESKTOP */}
            <nav className="header__nav">
              <a href="#home">{t.home}</a>
              <a href="#features">{t.features}</a>
              <a href="#security">{t.security}</a>
              <a href="#faq">{t.faq}</a>

              {/* <a href="#security">{t.security}</a>
              <a href="#tribes">{t.tribes}</a> */}
            </nav>
          </div>

          {/* RIGHT */}
          <div className="header__right">
            <div className="language-switcher">
              <FaGlobe />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option value="fr">FR</option>
                <option value="en">EN</option>
              </select>
            </div>

            <Button variant="primary" className="header__cta">
              {t.download}
            </Button>
          </div>

          {/* BURGER MOBILE */}
          <button
            className="header__burger"
            onClick={() => setMenuOpen(true)}
            aria-label="Menu"
          >
            <FaBars />
          </button>

        </div>
      </header>

      {/* MOBILE MODAL */}
      {menuOpen && (
        <div className="mobile-menu__overlay" onClick={closeMenu}>
          <div
            className="mobile-menu__modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mobile-menu__header">
              <FaTimes onClick={closeMenu} />
            </div>

            <nav className="mobile-menu__nav">
              <a href="#home" onClick={closeMenu}>{t.home}</a>
              <a href="#features" onClick={closeMenu}>{t.features}</a>
              <a href="#security" onClick={closeMenu}>{t.security}</a>
              {/* <a href="#tribes" onClick={closeMenu}>{t.tribes}</a> */}
              <a href="#faq" onClick={closeMenu}>{t.faq}</a>
            </nav>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;