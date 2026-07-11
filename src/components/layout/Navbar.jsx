import { useEffect, useState } from "react";
import "../../styles/navbar.css";
import { HiOutlineBars3BottomRight } from "react-icons/hi2";
import { IoClose } from "react-icons/io5";

const Navbar = () => {

    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {

        const handleScroll = () => {

            setScrolled(window.scrollY > 80);

        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);

    }, []);

    return (

        <header className={`navbar ${scrolled ? "scrolled" : ""}`}>

            <div className="nav-container">

                <div className="logo">

                    <span>XF</span>

                    <div>

                        <h3>XFACTOR</h3>

                        <p>ADVENTURES</p>

                    </div>

                </div>

                <nav className={menuOpen ? "nav-menu active" : "nav-menu"}>

                    <a href="#">About</a>

                    <a href="#">Services</a>

                    <a href="#">Destinations</a>

                    <a href="#">Blog</a>

                    <a href="#">Contact</a>

                </nav>

                <button className="book-btn">

                    Book Now

                </button>

                <button

                    className="menu-btn"

                    onClick={() => setMenuOpen(!menuOpen)}

                >

                    {

                        menuOpen

                            ?

                            <IoClose />

                            :

                            <HiOutlineBars3BottomRight />

                    }

                </button>

            </div>

        </header>

    );

};

export default Navbar;