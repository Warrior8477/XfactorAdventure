import "../../styles/footer.css";

import {
    FaInstagram,
    FaFacebookF,
    FaYoutube,
    FaWhatsapp,
    FaArrowUp,
    FaLocationDot,
    FaPhone,
    FaEnvelope,
} from "react-icons/fa6";

const Footer = () => {

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    const scrollToSection = (id) => {
        document
            .getElementById(id)
            ?.scrollIntoView({
                behavior: "smooth",
            });
    };

    return (
        <footer className="footer">

            <div className="footer-container">

                {/* TOP */}

                <div className="footer-top">

                    {/* BRAND */}

                    <div className="footer-brand">

                        <span className="footer-eyebrow">
                            EXPLORE BEYOND THE ORDINARY
                        </span>

                        <h2>
                            XFACTOR
                            <span>ADVENTURES.</span>
                        </h2>

                        <p>
                            Creating unforgettable Himalayan adventures,
                            wild stories and experiences that stay with you
                            long after the journey ends.
                        </p>

                        <div className="footer-socials">

                            <a
                                href="#"
                                aria-label="Instagram"
                            >
                                <FaInstagram />
                            </a>

                            <a
                                href="#"
                                aria-label="Facebook"
                            >
                                <FaFacebookF />
                            </a>

                            <a
                                href="#"
                                aria-label="YouTube"
                            >
                                <FaYoutube />
                            </a>

                            <a
                                href="#"
                                aria-label="WhatsApp"
                            >
                                <FaWhatsapp />
                            </a>

                        </div>

                    </div>

                    {/* EXPLORE */}

                    <div className="footer-column">

                        <h3>
                            Explore
                        </h3>

                        <button
                            onClick={() =>
                                scrollToSection("featured")
                            }
                        >
                            Adventures
                        </button>

                        <a href="#">
                            Trekking
                        </a>

                        <a href="#">
                            Camping
                        </a>

                        <a href="#">
                            River Rafting
                        </a>

                        <a href="#">
                            Expeditions
                        </a>

                    </div>

                    {/* COMPANY */}

                    <div className="footer-column">

                        <h3>
                            Company
                        </h3>

                        <a href="#">
                            About XFactor
                        </a>

                        <a href="#">
                            Why Choose Us
                        </a>

                        <a href="#">
                            Gallery
                        </a>

                        <a href="#">
                            Contact
                        </a>

                        <a href="#">
                            Blogs
                        </a>

                    </div>

                    {/* CONTACT */}

                    <div className="footer-column footer-contact">

                        <h3>
                            Find Us
                        </h3>

                        <a href="#">
                            <FaLocationDot />

                            <span>
                                Uttarakhand,
                                <br />
                                India
                            </span>
                        </a>

                        <a href="tel:+919999999999">
                            <FaPhone />

                            <span>
                                +91 99999 99999
                            </span>
                        </a>

                        <a href="mailto:hello@xfactoradventures.com">
                            <FaEnvelope />

                            <span>
                                hello@xfactoradventures.com
                            </span>
                        </a>

                    </div>

                </div>

                {/* DIVIDER */}

                <div className="footer-divider" />

                {/* BOTTOM */}

                <div className="footer-bottom">

                    <p>
                        © {new Date().getFullYear()} XFactor Adventures.
                        All Rights Reserved.
                    </p>

                    <div className="footer-legal">

                        <a href="#">
                            Privacy Policy
                        </a>

                        <a href="#">
                            Terms & Conditions
                        </a>

                        <a href="#">
                            Cancellation Policy
                        </a>

                    </div>

                    <button
                        className="footer-top-button"
                        onClick={scrollToTop}
                        aria-label="Scroll to top"
                    >
                        <FaArrowUp />
                    </button>

                </div>

            </div>

            {/* LARGE BRAND WATERMARK */}

            <div className="footer-watermark">
                XFACTOR
            </div>

        </footer>
    );
};

export default Footer;