import Button from "../Button/Button";
import { useLanguage } from "../../../context/useLanguage";
import suivreScore from "../../../assets/Suivreciscore1.svg";
import epargneSecurite from "../../../assets/epargneensecurité 2.svg";
import tribu from "../../../assets/Tribu.svg";

import "./Features.css";

const Features = () => {

    // t contient toutes les chaînes traduites selon la langue active
    const { t } = useLanguage();

    //  Fonction permettant de scroller vers une section précise de la page
    const scrollToSection = (id) => {
        // On récupère l'élément correspondant à l'id
        const element = document.getElementById(id);

        // Si l'élément existe on scroll vers lui
        if (element) {
            // scrollIntoView permet un défilement fluide vers la section
            element.scrollIntoView({ behavior: "smooth" });

        }
    };

    return (
        // Section principale des fonctionnalités
        <section id="features" className="features">

            <div className="container">

                {/* Titre principal de la section */}
                <h3 className="features__title">
                    {t.featuresTitle}
                </h3>

                {/* Texte descriptif de la section */}
                <p className="features__text">
                    {t.featuresSubTitle}
                </p>

                {/* Grille contenant les cartes des fonctionnalités */}
                <div className="features__grid">

                    {/* {CARD 1 : CiScore} */}
                    <div className="feature__card">

                        {/* Illustration de la fonctionnalité */}
                        <img
                            src={suivreScore}
                            alt="Suivre son score"
                            className="feature__image" />
                        {/* Titre de la fonctionnalité */}
                        <h4>{t.feature1Title}</h4>

                        {/* Description de la fonctionnalité */}
                        <p>{t.feature1Description}</p>

                        {/* Bouton permettant de scroller vers la section CiScore */}
                        <Button
                            variant="primary"
                            onClick={() => scrollToSection("ciscore")}>
                            {t.downloadCika}
                        </Button>
                    </div>

                    {/*CARD 2 : Wallet / Épargne */}
                    <div className="feature__card">
                        <img
                            src={epargneSecurite}
                            alt="Épargne en sécurité"
                            className="feature__image" />

                        <h4>{t.feature2Title}</h4>
                        <p>{t.feature2Description}</p>

                        {/* Scroll vers la section wallet */}
                        <Button
                            variant="primary"
                            onClick={() => scrollToSection("wallet")}>
                            {t.downloadCika}
                        </Button>
                    </div>

                    {/* {CARD 3 : Tribu / Tontine} */}
                    <div className="feature__card">
                        <img
                            src={tribu}
                            alt="Tribu"
                            className="feature__image" />

                        <h4>{t.feature3Title}</h4>
                        <p>{t.feature3Description}</p>

                        {/* Scroll vers la section Tribu */}
                        <Button
                            variant="primary"
                            onClick={() => scrollToSection("tribu")}>
                            {t.downloadCika}
                        </Button>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;
