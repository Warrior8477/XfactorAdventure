// src/components/layout/Loader.jsx

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import "../../styles/loader.css";
import { useLoader } from "../../context/LoaderContext";

const Loader = ({ onComplete }) => {
    const { setLoadingFinished } = useLoader();
    const loaderRef = useRef(null);
    const logoRef = useRef(null);
    const titleRef = useRef(null);
    const taglineRef = useRef(null);
    const progressRef = useRef(null);
    const progressFillRef = useRef(null);

    onComplete: () => {

        console.log("Loader Finished");

        setLoadingFinished(true);

        if (onComplete) {
            onComplete();
        }

    },


        useLayoutEffect(() => {
            const ctx = gsap.context(() => {
                const tl = gsap.timeline({
                    defaults: {
                        ease: "power3.out",
                    },
                    onComplete: () => {
                        if (onComplete) onComplete();
                    },
                });

                // Initial State
                gsap.set(
                    [
                        logoRef.current,
                        titleRef.current,
                        taglineRef.current,
                        progressRef.current,
                    ],
                    {
                        opacity: 0,
                    }
                );

                gsap.set(progressFillRef.current, {
                    width: "0%",
                });

                // Animation
                tl.fromTo(
                    logoRef.current,
                    {
                        opacity: 0,
                        scale: 0.6,
                    },
                    {
                        opacity: 1,
                        scale: 1,
                        duration: 0.8,
                        ease: "power4.out",
                    }
                )

                    .to(
                        titleRef.current,
                        {
                            opacity: 1,
                            y: 0,
                            duration: 0.6,
                        },
                        "-=0.35"
                    )

                    .to(
                        taglineRef.current,
                        {
                            opacity: 1,
                            y: 0,
                            duration: 0.6,
                        },
                        "-=0.45"
                    )

                    .to(
                        progressRef.current,
                        {
                            opacity: 1,
                            duration: 0.3,
                        },
                        "-=0.4"
                    )

                    .to(progressFillRef.current, {
                        width: "100%",
                        duration: 1.4,
                        ease: "power2.inOut",
                    })

                    .to(
                        loaderRef.current,
                        {
                            yPercent: -100,
                            duration: 1,
                            ease: "power4.inOut",
                        },
                        "+=0.2"
                    );
            }, loaderRef);

            return () => ctx.revert();
        }, [onComplete]);

    return (
        <div ref={loaderRef} className="loader">

            <div className="loader-content">

                <div ref={logoRef} className="loader-logo">
                    XF
                </div>

                <h1 ref={titleRef} className="loader-title">
                    XFACTOR ADVENTURES
                </h1>

                <p ref={taglineRef} className="loader-tagline">
                    Explore the Himalayas.
                    <br />
                    Collect Stories, Not Just Photographs.
                </p>

                <div
                    ref={progressRef}
                    className="loader-progress"
                >
                    <div
                        ref={progressFillRef}
                        className="loader-progress-fill"
                    />
                </div>

            </div>

        </div>
    );
};

export default Loader;