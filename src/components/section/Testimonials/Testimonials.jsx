import { useLanguage } from "../../../context/useLanguage";
import avatar1 from "../../../assets/avatar1.png";
import avatar2 from "../../../assets/avatar2.png";
import avatar3 from "../../../assets/avatar3.png";

import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";

import "./Testimonials.css";

const Testimonials = () => {

    const { t } = useLanguage();

    //  Hook permettant de détecter si un élément est visible dans le viewport
    const { ref: titleRef, inView: titleVisible } = useInView({
        // L'animation se déclenche une seule fois
        triggerOnce: true,
        // L'élément est considéré visible quand 30% apparaît à l'écran
        threshold: 0.3
    });

    // Tableau contenant les témoignages utilisateurs
    const testimonials = [
        {
            avatar: avatar1,
            name: t.testimonial1Name,
            city: t.testimonial1City,
            text: t.testimonial1Text
        },
        {
            avatar: avatar2,
            name: t.testimonial2Name,
            city: t.testimonial2City,
            text: t.testimonial2Text
        },
        {
            avatar: avatar3,
            name: t.testimonial3Name,
            city: t.testimonial3City,
            text: t.testimonial3Text
        }
    ];

    //  State permettant de stocker l'index du témoignage affiché
    const [currentSlide, setCurrentSlide] = useState(0);


    //  Fonction permettant d'aller au témoignage suivant
    const nextSlide = () => {
        setCurrentSlide(prev =>
            prev === testimonials.length - 1 ? 0 : prev + 1
        );

    };


    //Fonction permettant d'aller au témoignage précédent
    const prevSlide = () => {

        setCurrentSlide(prev =>
            prev === 0 ? testimonials.length - 1 : prev - 1
        );

    };


    // useEffect permettant de faire défiler automatiquement
    // les témoignages toutes les 5 secondes.
    useEffect(() => {
        const interval = setInterval(() => {

            setCurrentSlide(prev =>
                prev === testimonials.length - 1 ? 0 : prev + 1
            );

        }, 5000);

        // nettoyage de l'intervalle
        return () => clearInterval(interval);

    }, [testimonials.length]);


    return (

        <section className="testimonials-section">
            <div className="container">

                {/* Titre de la section.*/}
                <h3
                    ref={titleRef}
                    className={`testimonials__title ${titleVisible ? "title-visible" : ""}`}>
                    {t.testimonialsTitle}
                    <span></span>
                </h3>

                {/* Slider contenant le témoignage affiché */}
                <div className="testimonial__slider">

                    {/* Bouton pour aller au témoignage précédent */}
                    <button className="testimonial__arrow left" onClick={prevSlide}>
                        <FaChevronLeft />
                    </button>
                    <div>
                        {/* Texte du témoignage */}
                        <p className="testimonial__text">
                            "{testimonials[currentSlide].text}"
                        </p>

                        {/* Informations de l'auteur */}
                        <div className="testimonial__author">

                            {/* Avatar utilisateur */}
                            <img
                                src={testimonials[currentSlide].avatar}
                                alt={testimonials[currentSlide].name}
                                className="testimonial__avatar" />

                            <div className="testimonial__info">
                                {/* Nom */}
                                <span className="testimonial__name">
                                    {testimonials[currentSlide].name}
                                </span>

                                {/* Ville */}
                                <span className="testimonial__city">
                                    {testimonials[currentSlide].city}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Bouton pour aller au témoignage suivant */}
                    <button className="testimonial__arrow right" onClick={nextSlide}>
                        <FaChevronRight />
                    </button>
                </div>

                {/* Indicateurs (dots) permettant de naviguer entre les slides */}
                <div className="testimonial__dots">

                    {testimonials.map((_, index) => (
                        <span
                            key={index}

                            // Dot actif si l'index correspond au slide actuel
                            className={`dot ${currentSlide === index ? "active" : ""}`}

                            // Permet de sélectionner directement un témoignage
                            onClick={() => setCurrentSlide(index)}>

                        </span>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Testimonials;