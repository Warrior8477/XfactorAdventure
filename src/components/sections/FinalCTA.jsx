import "../../styles/finalCTA.css";

import { useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";
import { FaArrowRight } from "react-icons/fa6";
import gsap from "gsap";

import ctaVideo from "../../assets/videos/hero.mp4";

const FinalCTA = () => {
    const sectionRef = useRef(null);

    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.25,
    });

    useEffect(() => {
        if (!inView || !sectionRef.current) return;

        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            tl.to(".cta-bg", {
                scale: 1,
                duration: 1.8,
                ease: "power3.out",
            })

                .to(
                    ".cta-eyebrow",
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.5,
                        ease: "power3.out",
                    },
                    "-=1.2"
                )

                .to(
                    ".cta-title-line",
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        stagger: 0.14,
                        ease: "power4.out",
                    },
                    "-=0.3"
                )

                .to(
                    ".cta-description",
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.6,
                        ease: "power3.out",
                    },
                    "-=0.35"
                )

                .to(
                    ".cta-actions",
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.6,
                        ease: "power3.out",
                    },
                    "-=0.3"
                );
        }, sectionRef);

        return () => ctx.revert();
    }, [inView]);

    const scrollToAdventures = () => {
        document
            .getElementById("featured")
            ?.scrollIntoView({
                behavior: "smooth",
            });
    };

    return (
        <section
            ref={(element) => {
                sectionRef.current = element;
                ref(element);
            }}
            className="final-cta"
        >
            {/* Background */}

            <video
                className="cta-bg"
                autoPlay
                muted
                loop
                playsInline
            >
                <source src={ctaVideo} type="video/mp4" />
            </video>

            {/* Overlays */}

            <div className="cta-dark-overlay" />

            <div className="cta-gradient-overlay" />

            {/* Content */}

            <div className="cta-container">
                <span className="cta-eyebrow">
                    THE MOUNTAINS ARE CALLING
                </span>

                <h2 className="cta-title">
                    <span className="cta-title-line">
                        YOUR NEXT STORY
                    </span>

                    <span className="cta-title-line cta-title-accent">
                        STARTS HERE.
                    </span>
                </h2>

                <p className="cta-description">
                    Leave the ordinary behind. Discover wild trails,
                    unforgettable landscapes and adventures that stay with
                    you long after the journey ends.
                </p>

                <div className="cta-actions">
                    <button
                        type="button"
                        className="cta-primary"
                        onClick={scrollToAdventures}
                    >
                        Explore Adventures

                        <FaArrowRight />
                    </button>

                    <button
                        type="button"
                        className="cta-secondary"
                    >
                        Plan Your Trip
                    </button>
                </div>
            </div>

            {/* Bottom text */}

            <span className="cta-watermark">
                XFACTOR
            </span>
        </section>
    );
};

export default FinalCTA;