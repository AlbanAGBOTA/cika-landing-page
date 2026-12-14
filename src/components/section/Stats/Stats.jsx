import { useLanguage } from "../../../context/useLanguage";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { FaStar, FaUsers, FaWallet, FaLayerGroup } from "react-icons/fa";
import "./Stats.css";

const Stats = () => {

    const { t } = useLanguage();

    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.3
    });

    return (

        <section id="stats" className="stats">

            {/* Background shapes */}
            <div className="stats__bg stats__bg1"></div>
            <div className="stats__bg stats__bg2"></div>

            <div className="container">

                <h3 className={`stats__section-title ${inView ? "title-visible" : ""}`}>
                    Cika en chiffres
                </h3>

                <div ref={ref} className="stats__grid">

                    <div className="stats__card">

                        <div className="stats__icon">
                            <FaUsers />
                        </div>

                        <h4>
                            {inView && <CountUp end={3000} duration={2} separator=" " />}+
                        </h4>

                        <p>{t.statsUsers}</p>

                    </div>

                    <div className="stats__card">

                        <div className="stats__icon">
                            <FaLayerGroup />
                        </div>

                        <h4>
                            {inView && <CountUp end={800} duration={2} />}+
                        </h4>

                        <p>{t.statsTribes}</p>

                    </div>

                    <div className="stats__card">

                        <div className="stats__icon">
                            <FaWallet />
                        </div>

                        <h4>
                            {inView && <CountUp end={2.9} decimals={1} duration={2} />}M€
                        </h4>

                        <p>{t.statsSaved}</p>

                    </div>

                    <div className="stats__card">

                        <div className="stats__icon">
                            <FaStar />
                        </div>

                        <h4>4.8/5</h4>

                        <div className="stats__stars">
                            <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                        </div>

                        <p>{t.statsRating}</p>

                    </div>

                </div>

            </div>

        </section>

    );
};

export default Stats;