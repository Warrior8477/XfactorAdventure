import "../../styles/adventureCategories.css";
import categories from "../../data/categories";

import { FaArrowRight } from "react-icons/fa6";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import gsap from "gsap";

const AdventureCategories = () => {

    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.25,
    });

    useEffect(() => {

        if (!inView) return;

        const tl = gsap.timeline();

        tl.to(".category-subtitle", {
            opacity: 1,
            y: 0,
            duration: .5,
        })

            .to(".category-title", {
                opacity: 1,
                y: 0,
                duration: .6,
            }, "-=0.2")

            .to(".category-description", {
                opacity: 1,
                y: 0,
                duration: .6,
            }, "-=0.3")

            .to(".adventure-card", {
                opacity: 1,
                y: 0,
                stagger: .15,
                duration: .8,
                ease: "power3.out",
            }, "-=0.2");

    }, [inView]);

    return (

        <section
            ref={ref}
            className="adventure-categories"
        >

            <div className="adventure-container">

                <span className="category-subtitle">
                    FIND YOUR PERFECT ADVENTURE
                </span>

                <h2 className="category-title">
                    Explore Activities For Every Explorer
                </h2>

                <p className="category-description">
                    Whether you're looking for thrilling treks, peaceful camping,
                    exciting rafting or unforgettable nights under the stars,
                    there's an adventure waiting for you.
                </p>

                <div className="category-grid">

                    {

                        categories.map((item) => (

                            <div
                                key={item.id}
                                className={`adventure-card ${item.size}`}
                            >

                                <img
                                    src={item.image}
                                    alt={item.title}
                                />

                                <div className="card-overlay">

                                    <div className="card-bottom">

                                        <h3>
                                            {item.title}
                                        </h3>

                                        <button>

                                            <FaArrowRight />

                                        </button>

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

export default AdventureCategories;