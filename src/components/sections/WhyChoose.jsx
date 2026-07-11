import "../../styles/whyChoose.css";
import whyChoose from "../../data/whyChoose";

import { useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";
import gsap from "gsap";

const WhyChoose = () => {
    const sectionRef = useRef(null);

    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

    useEffect(() => {
        if (!inView || !sectionRef.current) return;

        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            tl.to(".why-eyebrow", {
                opacity: 1,
                y: 0,
                duration: 0.5,
                ease: "power3.out",
            })

                .to(
                    ".why-title-line",
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.75,
                        stagger: 0.12,
                        ease: "power4.out",
                    },
                    "-=0.2"
                )

                .to(
                    ".why-intro",
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.6,
                        ease: "power3.out",
                    },
                    "-=0.35"
                )

                .to(
                    ".why-card",
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        stagger: 0.14,
                        ease: "power3.out",
                    },
                    "-=0.2"
                );
        }, sectionRef);

        return () => ctx.revert();
    }, [inView]);

    return (
        <section
            ref={(element) => {
                sectionRef.current = element;
                ref(element);
            }}
            className="why-choose"
        >
            <div className="why-container">
                <div className="why-header">
                    <div className="why-heading">
                        <span className="why-eyebrow">
                            WHY XFACTOR
                        </span>

                        <h2 className="why-title">
                            <span className="why-title-line">
                                ADVENTURE WITH
                            </span>

                            <span className="why-title-line why-title-accent">
                                CONFIDENCE.
                            </span>
                        </h2>
                    </div>

                    <div className="why-intro">
                        <p>
                            Safety isn't an add-on.
                            <br />
                            Experience isn't optional.
                        </p>

                        <span>
                            From the first trail to the final summit,
                            every journey is built around safety,
                            experience and unforgettable moments.
                        </span>
                    </div>
                </div>

                <div className="why-grid">
                    {whyChoose.map((item) => {
                        const Icon = item.icon;

                        return (
                            <article
                                className="why-card"
                                key={item.id}
                            >
                                <span className="why-number">
                                    {item.number}
                                </span>

                                <div className="why-icon">
                                    <Icon />
                                </div>

                                <div className="why-card-line" />

                                <h3>
                                    {item.title}
                                </h3>

                                <p>
                                    {item.description}
                                </p>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default WhyChoose;