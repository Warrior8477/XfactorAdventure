import "../../styles/hero.css";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import heroVideo from "../../assets/videos/hero.mp4";
import { FaArrowRight } from "react-icons/fa6";

const Hero = () => {
    const hero = useRef(null);
    const subtitle = useRef(null);
    const description = useRef(null);
    const buttons = useRef(null);
    const scroll = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {

            // Initial State
            gsap.set(subtitle.current, {
                opacity: 0,
                y: 40,
            });

            gsap.set(".hero-title span", {
                opacity: 0,
                y: 120,
            });

            gsap.set(description.current, {
                opacity: 0,
                y: 30,
            });

            gsap.set(".hero-tags", {
                opacity: 0,
                y: 20,
            });

            gsap.set(buttons.current, {
                opacity: 0,
                y: 35,
                scale: 0.9,
            });

            gsap.set(scroll.current, {
                opacity: 0,
                y: 20,
            });

            // Timeline
            const tl = gsap.timeline({
                defaults: {
                    ease: "power4.out",
                },
            });

            tl.to(subtitle.current, {
                opacity: 1,
                y: 0,
                duration: 0.8,
            })

                .to(
                    ".hero-title span",
                    {
                        opacity: 1,
                        y: 0,
                        stagger: 0.18,
                        duration: 1,
                    },
                    "-=0.35"
                )

                .to(
                    description.current,
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.7,
                    },
                    "-=0.5"
                )

                .to(
                    ".hero-tags",
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.6,
                    },
                    "-=0.5"
                )

                .to(
                    buttons.current,
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.8,
                        ease: "back.out(1.5)",
                    },
                    "-=0.45"
                )

                .to(
                    scroll.current,
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.6,
                    },
                    "-=0.5"
                );

        }, hero);

        return () => ctx.revert();

    }, []);

    return (
        <section ref={hero} className="hero">
            {/* Background Video */}
            <video
                className="hero-video"
                autoPlay
                muted
                loop
                playsInline
            >
                <source src={heroVideo} type="video/mp4" />
            </video>

            {/* Overlay */}
            <div className="hero-overlay"></div>
            <div className="hero-gradient"></div>

            {/* Content */}
            <div className="hero-content">
                <span
                    ref={subtitle}
                    className="hero-subtitle"
                >
                    XFACTOR ADVENTURES
                </span>

                <h1 className="hero-title">
                    <span>EXPLORE</span>
                    <span>THE HIMALAYAS</span>
                </h1>

                <p
                    ref={description}
                    className="hero-description"
                >
                    Collect Stories, Not Just Photographs.
                </p>

                <div className="hero-tags">
                    Trek • Camping • River Rafting • Expeditions
                </div>

                <div
                    ref={buttons}
                    className="hero-buttons"
                >
                    <button className="btn-primary">
                        Explore Adventures
                        <FaArrowRight />
                    </button>

                    <button className="btn-secondary">
                        Contact Us
                    </button>
                </div>

                <div
                    ref={scroll}
                    className="scroll-indicator"
                >
                    <span>SCROLL</span>

                    <div className="scroll-line">
                        <div className="scroll-dot"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;