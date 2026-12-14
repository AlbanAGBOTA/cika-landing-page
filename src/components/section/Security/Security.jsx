// import { FaShieldAlt, FaLock, FaUserCheck, FaDatabase, FaSearch, FaUniversity } from "react-icons/fa";
// import { useLanguage } from "../../context/useLanguage";
// import "./Security.css";

// const Security = () => {
//   const { t } = useLanguage();

//   return (
//     <section id="security" className="security">
//       <div className="container security__wrapper">

//         <div className="security__header">
//           <span className="security__label">{t.securityLabel}</span>

//           <h2 className="security__title">
//             {t.securityTitle}
//           </h2>

//           <p className="security__description">
//             {t.securityDescription}
//           </p>
//         </div>

//         <div className="security__grid">

//           <div className="security__item">
//             <FaShieldAlt className="security__icon" />
//             <p>{t.securityItem1}</p>
//           </div>

//           <div className="security__item">
//             <FaLock className="security__icon" />
//             <p>{t.securityItem2}</p>
//           </div>

//           <div className="security__item">
//             <FaUserCheck className="security__icon" />
//             <p>{t.securityItem3}</p>
//           </div>

//           <div className="security__item">
//             <FaDatabase className="security__icon" />
//             <p>{t.securityItem4}</p>
//           </div>

//           <div className="security__item">
//             <FaSearch className="security__icon" />
//             <p>{t.securityItem5}</p>
//           </div>
//           <div className="security__item">
//             <FaUniversity className="security__icon" />
//             <p>{t.securityItem6}</p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };
// export default Security;


import {
  FaShieldAlt,
  FaLock,
  FaUserCheck,
  FaDatabase,
  FaSearch,
  FaUniversity
} from "react-icons/fa";

import { useLanguage } from "../../../context/useLanguage";
import "./Security.css";

const Security = () => {

  const { t } = useLanguage();

  const items = [
    {
      icon: <FaShieldAlt />,
      title: t.securityTitle1,
      text: t.securityItem1
    },
    {
      icon: <FaLock />,
      title: t.securityTitle2,
      text: t.securityItem2
    },
    {
      icon: <FaUserCheck />,
      title: t.securityTitle3,
      text: t.securityItem3
    },
    {
      icon: <FaDatabase />,
      title: t.securityTitle4,
      text: t.securityItem4
    },
    {
      icon: <FaSearch />,
      title: t.securityTitle5,
      text: t.securityItem5
    },
    {
      icon: <FaUniversity />,
      title: t.securityTitle6,
      text: t.securityItem6
    }
  ];

  return (
    <section id="security" className="security">

      <div className="container security__wrapper">

        <div className="security__header">

          <span className="security__label">
            {t.securityLabel}

          </span>

          <h2 className="security__title">
            {t.securityTitle}
          </h2>

          <p className="security__description">
            {t.securityDescription}
          </p>

        </div>

        <div className="security__grid">
          {items.map((item, index) => (
            <div key={index} className="security__card">

              <div className="security__cardTop">

                <div className="security__icon">
                  {item.icon}
                </div>

                <h4>{item.title}</h4>

              </div>

              <p>{item.text}</p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Security;