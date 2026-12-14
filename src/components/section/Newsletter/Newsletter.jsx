// const Newletter = ()=>{
//     return {
//         <section className="newsletter-cta">
//                 <div className="container newsletter-cta__wrapper">
//                     <button
//                         className="newsletter-cta__button"
//                         onClick={() => setNewsletterOpen(true)}
//                     >
//                         {t.newsletterButton}
//                     </button>
//                 </div>
//             </section>

//             {newsletterOpen && (
//                 <div
//                     className="newsletter__overlay"
//                     onClick={() => setNewsletterOpen(false)}>
//                     <div
//                         className="newsletter__modal"
//                         onClick={(e) => e.stopPropagation()}>
//                         <h2>{t.newsletterTitle}</h2>
//                         <p>{t.newsletterDescription}</p>

//                         <form className="newsletter__form">
//                             <input type="text" placeholder={t.newsletterNamePlaceholder} />
//                             <input
//                                 type="email"
//                                 placeholder={t.newsletterEmailPlaceholder}
//                                 required
//                             />
//                             <div className="newsletter__checkbox">
//                                 <input type="checkbox" required />
//                                 <label>{t.newsletterConsent}</label>
//                             </div>

//                             <Button>{t.newsletterSubscribe}</Button>
//                             <small>{t.newsletterUnsubscribe}</small>
//                         </form>
//                     </div>
//                 </div>
//             )}
//     }
// }



import { useState } from "react";
import Button from "../Button/Button";
import { useLanguage } from "../../../context/useLanguage";
import "./Newsletter.css";

const Newsletter = () => {
  const { t } = useLanguage();
  const [newsletterOpen, setNewsletterOpen] = useState(false);

  return (
    <>
      {/* ===== BOUTON NEWSLETTER ===== */}
      <section className="newsletter-cta">
        <div className="container newsletter-cta__wrapper">
          <button
            className="newsletter-cta__button"
            onClick={() => setNewsletterOpen(true)}
          >
            {t.newsletterButton}
          </button>
        </div>
      </section>

      {/* ===== MODAL NEWSLETTER ===== */}
      {newsletterOpen && (
        <div
          className="newsletter__overlay"
          onClick={() => setNewsletterOpen(false)}
        >
          <div
            className="newsletter__modal"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>{t.newsletterTitle}</h2>
            <p>{t.newsletterDescription}</p>

            <form className="newsletter__form">
              <input
                type="text"
                placeholder={t.newsletterNamePlaceholder}
              />

              <input
                type="email"
                placeholder={t.newsletterEmailPlaceholder}
                required
              />

              <div className="newsletter__checkbox">
                <input type="checkbox" required />
                <label>{t.newsletterConsent}</label>
              </div>

              <Button>{t.newsletterSubscribe}</Button>

              <small>{t.newsletterUnsubscribe}</small>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Newsletter;