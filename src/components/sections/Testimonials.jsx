import "../../styles/testimonials.css";
import testimonials from "../../data/testimonials";

import { useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";
import { FaQuoteLeft, FaStar } from "react-icons/fa6";
import gsap from "gsap";

const Testimonials = () => {
    const sectionRef = useRef(null);

    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

    const featuredReview = testimonials.find(
        (item) => item.featured
    );

    const sideReviews = testimonials.filter(
        (item) => !item.featured
    );

    const getInitials = (name) => {
        return name
            .split(" ")
            .map((word) => word[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();
    };

    useEffect(() => {
        if (!inView || !sectionRef.current) return;

        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            tl.to(".testimonial-eyebrow", {
                opacity: 1,
                y: 0,
                duration: 0.5,
                ease: "power3.out",
            })

                .to(
                    ".testimonial-title-line",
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
                    ".testimonial-description",
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.6,
                        ease: "power3.out",
                    },
                    "-=0.35"
                )

                .to(
                    ".featured-testimonial",
                    {
                        opacity: 1,
                        x: 0,
                        duration: 0.9,
                        ease: "power4.out",
                    },
                    "-=0.2"
                )

                .to(
                    ".side-testimonial",
                    {
                        opacity: 1,
                        x: 0,
                        duration: 0.7,
                        stagger: 0.14,
                        ease: "power3.out",
                    },
                    "-=0.5"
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
            className="testimonials-section"
        >
            <div className="testimonials-container">

                {/* Header */}

                <div className="testimonials-header">
                    <div className="testimonials-heading">
                        <span className="testimonial-eyebrow">
                            WHAT EXPLORERS SAY
                        </span>

                        <h2 className="testimonial-title">
                            <span className="testimonial-title-line">
                                REAL PEOPLE.
                            </span>

                            <span className="testimonial-title-line testimonial-title-accent">
                                REAL ADVENTURES.
                            </span>
                        </h2>
                    </div>

                    <p className="testimonial-description">
                        Every trail has a story. Every adventure leaves a
                        memory. Here's what our explorers say about their
                        journeys with XFactor.
                    </p>
                </div>

                {/* Reviews */}

                <div className="testimonials-grid">

                    {/* Featured Review */}

                    {featuredReview && (
                        <article className="featured-testimonial">

                            <FaQuoteLeft className="featured-quote-icon" />

                            <div className="testimonial-stars">
                                {Array.from({
                                    length: featuredReview.rating,
                                }).map((_, index) => (
                                    <FaStar key={index} />
                                ))}
                            </div>

                            <blockquote>
                                {featuredReview.review}
                            </blockquote>

                            <div className="testimonial-user">
                                <div className="testimonial-avatar">
                                    {getInitials(featuredReview.name)}
                                </div>

                                <div className="testimonial-user-info">
                                    <h3>
                                        {featuredReview.name}
                                    </h3>

                                    <span>
                                        {featuredReview.adventure}
                                    </span>

                                    <small>
                                        {featuredReview.location}
                                    </small>
                                </div>
                            </div>

                        </article>
                    )}

                    {/* Side Reviews */}

                    <div className="side-testimonials">

                        {sideReviews.map((item) => (
                            <article
                                className="side-testimonial"
                                key={item.id}
                            >
                                <div className="side-testimonial-top">

                                    <div className="testimonial-stars">
                                        {Array.from({
                                            length: item.rating,
                                        }).map((_, index) => (
                                            <FaStar key={index} />
                                        ))}
                                    </div>

                                    <FaQuoteLeft className="side-quote-icon" />

                                </div>

                                <p>
                                    {item.review}
                                </p>

                                <div className="testimonial-user">

                                    <div className="testimonial-avatar">
                                        {getInitials(item.name)}
                                    </div>

                                    <div className="testimonial-user-info">
                                        <h3>
                                            {item.name}
                                        </h3>

                                        <span>
                                            {item.adventure}
                                        </span>

                                        <small>
                                            {item.location}
                                        </small>
                                    </div>

                                </div>
                            </article>
                        ))}

                    </div>

                </div>

            </div>
        </section>
    );
};

export default Testimonials;