// import { useState } from "react";
// import { FaChevronDown } from "react-icons/fa";
// import { useLanguage } from "../../../context/useLanguage";
// import { useInView } from "react-intersection-observer";
// import "./Faq.css";

// const Faq = () => {

//     const { t } = useLanguage();

//     const faqData = [
//         { q: t.faq1Question, a: t.faq1Answer },
//         { q: t.faq2Question, a: t.faq2Answer },
//         { q: t.faq3Question, a: t.faq3Answer },
//         { q: t.faq4Question, a: t.faq4Answer },
//         { q: t.faq5Question, a: t.faq5Answer },
//         { q: t.faq6Question, a: t.faq6Answer },
//         { q: t.faq7Question, a: t.faq7Answer },
//         { q: t.faq7Question, a: t.faq7Answer },
//     ];

//     const [openIndex, setOpenIndex] = useState(null);

//     const toggleFAQ = (index) => {
//         setOpenIndex(openIndex === index ? null : index);
//     };

//     const { ref: titleRef, inView: titleVisible } = useInView({
//         triggerOnce: true,
//         threshold: 0.3
//     });

//     const { ref: faqRef, inView: faqVisible } = useInView({
//         triggerOnce: true,
//         threshold: 0.2
//     });

//     return (
//         <section id="faq" className="faq-section">


//             <div className="container">

//                <h3
//                     ref={titleRef}
//                     className={`faq__section-title ${titleVisible ? "title-visible" : ""}`}>
//                     {t.faqTitle}
//                     <span></span>
//                 </h3>

//                 <div
//                     ref={faqRef}
//                     className={`faq-grid ${faqVisible ? "faq-visible" : ""}`}>

//                     {/* COLONNE GAUCHE */}
//                     <div className="faq-column">
//                         {faqData.slice(0, 4).map((item, index) => (
//                             <div key={index}>

//                                 <div
//                                     className={`faq__item ${openIndex === index ? "active" : ""}`}
//                                     onClick={() => toggleFAQ(index)}
//                                 >
//                                     <div className="faq__header">

//                                         <span className="faq__question">
//                                             {item.q}
//                                         </span>

//                                         <FaChevronDown
//                                             className={`faq__icon ${openIndex === index ? "rotate" : ""}`}
//                                         />

//                                     </div>
//                                 </div>

//                                 {openIndex === index && (
//                                     <div className="faq__answer-card">
//                                         {item.a}
//                                     </div>
//                                 )}

//                             </div>
//                         ))}
//                     </div>

//                     {/* COLONNE DROITE */}
//                     <div className="faq-column">
//                         {faqData.slice(4, 8).map((item, index) => (

//                             <div key={index + 4}>

//                                 <div
//                                     className={`faq__item ${openIndex === index + 4 ? "active" : ""}`}
//                                     onClick={() => toggleFAQ(index + 4)}
//                                 >

//                                     <div className="faq__header">

//                                         <span className="faq__question">
//                                             {item.q}
//                                         </span>

//                                         <FaChevronDown
//                                             className={`faq__icon ${openIndex === index + 4 ? "rotate" : ""}`}
//                                         />

//                                     </div>

//                                 </div>

//                                 {openIndex === index + 4 && (
//                                     <div className="faq__answer-card">
//                                         {item.a}
//                                     </div>
//                                 )}

//                             </div>

//                         ))}
//                     </div>

//                 </div>

//             </div>
//         </section>

//     );
// };

// export default Faq;



import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import { useLanguage } from "../../../context/useLanguage";
import { useInView } from "react-intersection-observer";
import "./Faq.css";

const Faq = () => {

    // Hook permettant d'accéder aux textes traduits
    // t contient toutes les chaînes selon la langue active
    const { t } = useLanguage();


    //Tableau contenant toutes les questions et réponses de la FAQ
    const faqData = [
        { q: t.faq1Question, a: t.faq1Answer },
        { q: t.faq2Question, a: t.faq2Answer },
        { q: t.faq3Question, a: t.faq3Answer },
        { q: t.faq4Question, a: t.faq4Answer },
        { q: t.faq5Question, a: t.faq5Answer },
        { q: t.faq6Question, a: t.faq6Answer },
        { q: t.faq7Question, a: t.faq7Answer },
        { q: t.faq7Question, a: t.faq7Answer },
    ];


    // State permettant de stocker l'index de la FAQ ouverte
    const [openIndex, setOpenIndex] = useState(null);


    // Fonction permettant d'ouvrir ou fermer une question FAQ
    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };


    // Hook permettant de détecter lorsque le titre
    //    de la section devient visible à l'écran.   
    const { ref: titleRef, inView: titleVisible } = useInView({

        // animation déclenchée une seule fois
        triggerOnce: true,
        // visible lorsque 30% de l'élément apparaît
        threshold: 0.3
    });


    /**
     * Hook permettant de détecter lorsque la grille FAQ
     * devient visible dans le viewport.
     * 
     * Cela permet d'ajouter une animation d'apparition
     * progressive des questions.
     */
    const { ref: faqRef, inView: faqVisible } = useInView({
        triggerOnce: true,
        // visible lorsque 20% de la section apparaît
        threshold: 0.2
    });


    return (
        <section id="faq" className="faq-section">

            <div className="container">

                {/* Titre de la section FAQ*/}
                <h3
                    ref={titleRef}
                    className={`faq__section-title ${titleVisible ? "title-visible" : ""}`}>
                    {t.faqTitle}
                    <span></span>
                </h3>


                {/* Grille contenant les questions FAQ*/}
                <div
                    ref={faqRef}
                    className={`faq-grid ${faqVisible ? "faq-visible" : ""}`}>

                    {/*COLONNE GAUCHE */}
                    <div className="faq-column">
                        {faqData.slice(0, 4).map((item, index) => (

                            <div key={index}>
                                {/* Question FAQ */}
                                <div
                                    className={`faq__item ${openIndex === index ? "active" : ""}`}
                                    onClick={() => toggleFAQ(index)}>

                                    <div className="faq__header">
                                        {/* Texte de la question */}
                                        <span className="faq__question">
                                            {item.q}
                                        </span>
                                        {/* Icône flèche avec rotation lorsque ouverte */}
                                        <FaChevronDown
                                            className={`faq__icon ${openIndex === index ? "rotate" : ""}`} />
                                    </div>
                                </div>

                                {/* Réponse affichée uniquement si la question est ouverte */}
                                {openIndex === index && (
                                    <div className="faq__answer-card">
                                        {item.a}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>


                    {/*  COLONNE DROITE */}
                    <div className="faq-column">
                        {faqData.slice(4, 8).map((item, index) => (

                            <div key={index + 4}>

                                <div
                                    className={`faq__item ${openIndex === index + 4 ? "active" : ""}`}
                                    onClick={() => toggleFAQ(index + 4)}>

                                    <div className="faq__header">
                                        <span className="faq__question">
                                            {item.q}
                                        </span>

                                        <FaChevronDown
                                            className={`faq__icon ${openIndex === index + 4 ? "rotate" : ""}`} />

                                    </div>
                                </div>

                                {/* Réponse affichée uniquement si la question correspond à l'index ouvert */}
                                {openIndex === index + 4 && (
                                    <div className="faq__answer-card">
                                        {item.a}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
export default Faq;