import "../../styles/featured.css";
import featured from "../../data/featured";

import { useState, useMemo, useEffect } from "react";
import { FaArrowRight, FaLocationDot, FaStar } from "react-icons/fa6";
import { useInView } from "react-intersection-observer";
import gsap from "gsap";

const categories = [
    "All",
    "Treks",
    "Camping",
    "Rafting",
    "Expeditions",
];

const Featured = () => {

    const [active, setActive] = useState("All");

    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

    const filteredData = useMemo(() => {

        if (active === "All") return featured;

        return featured.filter(item => item.category === active);

    }, [active]);

    useEffect(() => {

        if (!inView) return;

        gsap.to(".featured-subtitle", {
            opacity: 1,
            y: 0,
            duration: .6,
        });

        gsap.to(".featured-title", {
            opacity: 1,
            y: 0,
            duration: .8,
            delay: .15,
        });

        gsap.to(".featured-description", {
            opacity: 1,
            y: 0,
            duration: .8,
            delay: .25,
        });

        gsap.to(".category-btn", {
            opacity: 1,
            y: 0,
            duration: .7,
            stagger: .08,
            delay: .35,
        });

        gsap.to(".featured-card", {
            opacity: 1,
            y: 0,
            duration: .8,
            stagger: .12,
            delay: .45,
        });

    }, [inView]);

    useEffect(() => {

        gsap.fromTo(
            ".featured-card",
            {
                opacity: 0,
                y: 40,
            },
            {
                opacity: 1,
                y: 0,
                duration: .6,
                stagger: .08,
                ease: "power3.out",
            }
        );

    }, [active]);

    return (

        <section
            id="featured"
            className="featured"
            ref={ref}
        >

            <div className="featured-container">

                <span className="featured-subtitle">
                    FEATURED ADVENTURES
                </span>

                <h2 className="featured-title">
                    Choose Your Next Adventure
                </h2>

                <p className="featured-description">
                    Trek, camp, raft and explore the Himalayas with certified guides and unforgettable experiences.
                </p>

                {/* Category */}

                <div className="featured-categories">

                    {

                        categories.map((category) => (

                            <button

                                key={category}

                                onClick={() => setActive(category)}

                                className={`category-btn ${active === category ? "active" : ""}`}

                            >

                                {category}

                            </button>

                        ))

                    }

                </div>

                {/* Cards */}

                <div className="featured-grid">

                    {

                        filteredData.map((item) => (

                            <div
                                className="featured-card"
                                key={item.id}
                            >

                                <img
                                    src={item.image}
                                    alt={item.title}
                                />

                                <div className="featured-overlay">

                                    <span className="difficulty">

                                        {item.difficulty}

                                    </span>

                                    <div className="featured-content">

                                        <small>

                                            <FaLocationDot />

                                            {item.location}

                                        </small>

                                        <h3>

                                            {item.title}

                                        </h3>

                                        <p>

                                            {item.duration}

                                        </p>

                                        <div className="featured-bottom">

                                            <div>

                                                <h4>

                                                    {item.price}

                                                </h4>

                                                <span>

                                                    <FaStar />

                                                    {item.rating}

                                                </span>

                                            </div>

                                            <button>

                                                Explore

                                                <FaArrowRight />

                                            </button>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        ))

                    }

                </div>

            </div>

        </section>

    );

};

export default Featured;