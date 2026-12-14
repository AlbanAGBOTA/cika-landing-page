import Button from "../Button/Button";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import heroImage from "../../../assets/Tontineréinvene.svg";
import { useLanguage } from "../../../context/useLanguage";
import "./Hero.css";

const Hero = () => {
  const { t } = useLanguage();
  return (

    <section id="home" className="hero">
      <div className="container hero__wrapper">
        <div className="hero__content">

          <h2>{t.heroTitle}</h2>
          <p > {t.heroDescription} </p>
          <div className="btn">
            <Button variant="primary">{t.downloadHero}</Button>
          </div>

          <div className="hero__stores">
            <Button variant="store">
              <FaApple size={18} />
              <span>{t.appStore}</span>
            </Button>

            <Button variant="store">
              <FaGooglePlay size={18} />
              <span>{t.googlePlay}</span>
            </Button>
          </div>

        </div>
        {/* IMAGE */}
        <div className="hero__image">
          <img src={heroImage} alt="Application CIKA" />
        </div>

      </div>
    </section>
  );
};
export default Hero;
