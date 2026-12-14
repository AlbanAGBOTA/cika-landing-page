
// import Header from "./components/section/Header";
// import Hero from "./components/section/Hero";
// import Features from "./components/section/Features";
// import HowItWorks from "./components/section/HowItWorks";
// import Footer from "./components/section/Footer";
// export default function App() {
//   return (
//     // <div style={{border:"2px solid blue", width:"100%", margin:"auto" }}>
//     <div style={{ width: "100%", margin: "auto" }}>
//       <Header />
//       <Hero />
//       <Features />
//       <HowItWorks />
//       <Footer />
//     </div>

//   )
// }

import Header from "./components/section/Header/Header";
import Hero from "./components/section/Hero/Hero";
import Features from "./components/section/Features/Features";
import HowItWorks from "./components/section/HowItWorks/HowItWorks";
import Footer from "./components/section/Footer/Footer";
import Security from "./components/section/Security/Security";
import { useLanguage } from "./context/useLanguage";
import Newsletter from "./components/section/Newsletter/Newsletter";
import Stats from "./components/section/Stats/Stats";
import Testimonials from "./components/section/Testimonials/Testimonials";
import Faq from "./components/section/Faq/Faq";

export default function App() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <>
      <Header
        language={language}
        setLanguage={setLanguage}
        t={t}
      />
      <Hero />
      <Features />
      <HowItWorks />
      <Security />
      <Stats />
      <Testimonials />
      <Faq />
      <Newsletter />
      <Footer />
    </>
  );
}