import { FaCheckCircle } from "react-icons/fa";
import Button from "../Button/Button";
import phoneImage from "../../../assets/ecrancika2.png";
import phoneImage1 from "../../../assets/screen1.png";
import { useLanguage } from "../../../context/useLanguage";
import transparenceImage from "../../../assets/Transparence.svg";
import "./HowItWorks.css";

const HowItWorks = () => {

    const { t } = useLanguage();

    return (
        <div>
            {/* ===== SECTION 1 : CISCORE ===== */}
            <section id="ciscore" className="how">
                <div className="container how__wrapper">
                    <div className="how__content">
                        <h3>{t.howTitle}</h3>
                        <p>{t.howDescription}</p>
                        <h4>{t.howSubtitle} </h4>
                        <div className="how__textblock">
                            <ul className="how__list">
                                <li>
                                    <FaCheckCircle className="how__icon" />
                                    {t.howPoint1}
                                </li>
                                <li>
                                    <FaCheckCircle className="how__icon" />
                                    {t.howPoint2}
                                </li>
                                <li>
                                    <FaCheckCircle className="how__icon" />
                                    {t.howPoint3}
                                </li>
                            </ul>
                        </div>

                        <div className="how__cta">
                            <Button variant="primary">{t.downloadHow}</Button>
                        </div>
                    </div>
                    <div className="how__image_ciscore">
                        <img src={phoneImage} alt="CiScore CIKA" />
                    </div>
                </div>
            </section>

            {/* ===== SECTION 2 : WALLET ===== */}
            <section id="wallet" className="how how--reverse">
                <div className="container how__wrapper">

                    {/* IMAGE EN PREMIER (on inverse ici) */}
                    <div className="how__image_wallet">
                        <img src={phoneImage1} alt="Sécurité CIKA" />
                    </div>

                    {/* CONTENU */}
                    <div className="how__content how__content--relative">
                        <h3>{t.walletSubtitleTitle}</h3>
                        <p>{t.walletSubtitleDescription}</p>
                        <h4>{t.walletSubtitle}</h4>
                        <ul className="how__list">
                            <li>
                                <FaCheckCircle className="how__icon" />
                                {t.walletSubtitlePoint1}
                            </li>
                            <li>
                                <FaCheckCircle className="how__icon" />
                                {t.walletSubtitlePoint2}
                            </li>
                            <li>
                                <FaCheckCircle className="how__icon" />
                                {t.walletSubtitlePoint3}
                            </li>
                        </ul>
                        <div className="how__cta">
                            <Button variant="primary">{t.downloadWallet}</Button>
                        </div>
                    </div>
                </div>

            </section>
            {/* ===== SECTION 3 : TRANSPARENCE ===== */}
            <section id="tribu" className="how">
                <div className="container how__wrapper">

                    <div className="how__content how__content--relative">
                        <h3>{t.transparencyTitle}</h3>
                        <p>{t.transparencySouTitle}</p>
                        <h4>{t.transparencyText}</h4>
                        <div className="how__textblock">
                            <ul className="how__list">
                                <li>
                                    <FaCheckCircle className="how__icon" />
                                    {t.transparencyPoint1}
                                </li>
                                <li>
                                    <FaCheckCircle className="how__icon" />
                                    {t.transparencyPoint2}
                                </li>
                                <li>
                                    <FaCheckCircle className="how__icon" />
                                    {t.transparencyPoint3}
                                </li>
                                <li>
                                    <FaCheckCircle className="how__icon" />
                                    {t.transparencyPoint4}
                                </li>
                            </ul>
                            <p>{t.transparencyText2}</p>
                        </div>
                        <div className="how__cta">
                            <Button variant="primary">{t.downloadTransparency}</Button>
                        </div>
                    </div>
                    <div className="how__image_tontine">
                        <img src={transparenceImage} alt="Transparence CIKA Finance" />
                    </div>
                </div>
            </section>
        </div>
    );
};
export default HowItWorks;
