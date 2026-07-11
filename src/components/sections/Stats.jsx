import "../../styles/stats.css";
import stats from "../../data/stats";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useInView } from "react-intersection-observer";

const Stats = () => {

    const sectionRef = useRef(null);

    const { ref, inView } = useInView({
        threshold: 0.35,
        triggerOnce: true,
    });

    useEffect(() => {

        if (!inView) return;

        const cards = gsap.utils.toArray(".stat-card");

        // Cards Animation
        gsap.to(cards, {

            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.18,
            ease: "power3.out",

        });

        // Counter Animation
        cards.forEach((card) => {

            const value = card.querySelector(".stat-number");

            const end = Number(value.dataset.value);

            const suffix = value.dataset.suffix;

            const counter = { value: 0 };

            gsap.to(counter, {

                value: end,

                duration: 2,

                delay: 0.25,

                ease: "power2.out",

                onUpdate: () => {

                    if (end % 1 !== 0) {

                        value.textContent =
                            counter.value.toFixed(1) + suffix;

                    } else {

                        value.textContent =
                            Math.floor(counter.value) + suffix;

                    }

                }

            });

        });

    }, [inView]);

    return (

        <section
            ref={(el) => {
                sectionRef.current = el;
                ref(el);
            }}
            className="stats"
        >

            <div className="stats-container">

                {

                    stats.map((item) => (

                        <div
                            key={item.id}
                            className="stat-card"
                        >

                            <h2
                                className="stat-number"
                                data-value={item.number}
                                data-suffix={item.suffix}
                            >
                                0{item.suffix}
                            </h2>

                            <h4>
                                {item.title}
                            </h4>

                            <p>
                                {item.description}
                            </p>

                        </div>

                    ))

                }

            </div>

        </section>

    );

};

export default Stats;