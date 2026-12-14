import "./Footer.css";
import Button from "../Button/Button";
import {
  FaApple,
  FaGooglePlay,
  FaFacebookF,
  FaLinkedinIn,
  FaXTwitter,
  FaEnvelope
} from "react-icons/fa6";
import footerImage from "../../../assets/logocika4.png";
import { useLanguage } from "../../../context/useLanguage";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="footer">

      <div className="footer__container">

        {/* COLONNE 1 - BRAND */}
        <div className="footer__col footer__brand">
          <img src={footerImage} alt="CIKA Logo" className="footer__logo" />

          <p className="footer__description">
            {t.footerDescription}
          </p>

          <div className="footer__copyright">
            {t.allRightsReserved} ©{new Date().getFullYear()}
          </div>
        </div>

        {/* COLONNE 2 - LEGAL (HORIZONTAL) */}
        <div className="footer__col footer__legal">
          <h4>{t.footerLegal}</h4>

          <div className="footer__legal-links">
            <a href="#">{t.legal}</a>
            <a href="#">{t.privacy}</a>
            <a href="#">{t.terms}</a>
          </div>
        </div>

        {/* COLONNE 3 - CONTACT */}
        <div className="footer__col">
          <h4>{t.footerContact}</h4>

          <a href="mailto:support@cika.app" className="footer__contact">
            <FaEnvelope />
            support@cika.app
          </a>

          <div className="footer__socials">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaXTwitter /></a>
          </div>

          <div className="footer__stores">
            <Button variant="store">
              <FaApple size={18} />
              <span>App Store</span>
            </Button>

            <Button variant="store">
              <FaGooglePlay size={18} />
              <span>Google Play</span>
            </Button>
          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;