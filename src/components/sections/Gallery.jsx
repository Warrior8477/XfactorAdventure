import "../../styles/gallery.css";
import gallery from "../../data/gallery";

import { useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";
import { FaArrowRight, FaLocationDot } from "react-icons/fa6";
import gsap from "gsap";

const Gallery = () => {
    const sectionRef = useRef(null);

    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.15,
    });

    useEffect(() => {
        if (!inView || !sectionRef.current) return;

        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            tl.to(".gallery-eyebrow", {
                opacity: 1,
                y: 0,
                duration: 0.5,
                ease: "power3.out",
            })

                .to(
                    ".gallery-title-line",
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.7,
                        stagger: 0.12,
                        ease: "power4.out",
                    },
                    "-=0.2"
                )

                .to(
                    ".gallery-description",
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.6,
                        ease: "power3.out",
                    },
                    "-=0.35"
                )

                .to(
                    ".gallery-item",
                    {
                        opacity: 1,
                        clipPath: "inset(0% 0% 0% 0%)",
                        duration: 1,
                        stagger: 0.12,
                        ease: "power4.inOut",
                    },
                    "-=0.15"
                )

                .to(
                    ".gallery-view-all",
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

    return (
        <section
            ref={(element) => {
                sectionRef.current = element;
                ref(element);
            }}
            className="gallery-section"
        >
            <div className="gallery-container">
                <div className="gallery-header">
                    <div className="gallery-heading">
                        <span className="gallery-eyebrow">
                            STORIES FROM THE WILD
                        </span>

                        <h2 className="gallery-title">
                            <span className="gallery-title-line">
                                MOMENTS THAT
                            </span>

                            <span className="gallery-title-line gallery-title-accent">
                                BECOME STORIES.
                            </span>
                        </h2>
                    </div>

                    <p className="gallery-description">
                        From silent Himalayan mornings to wild rivers and
                        unforgettable summits — every adventure leaves behind
                        a story worth remembering.
                    </p>
                </div>

                <div className="gallery-grid">
                    {gallery.map((item) => (
                        <article
                            key={item.id}
                            className={`gallery-item gallery-${item.size}`}
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                loading="lazy"
                            />

                            <div className="gallery-overlay">
                                <div className="gallery-content">
                                    <span className="gallery-location">
                                        <FaLocationDot />

                                        {item.location}
                                    </span>

                                    <h3>{item.title}</h3>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="gallery-view-all">
                    <button type="button">
                        View Full Gallery

                        <FaArrowRight />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Gallery;