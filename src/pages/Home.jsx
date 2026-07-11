import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";
import AdventureCategories from "../components/sections/AdventureCategories";
import Featured from "../components/sections/Featured";
import FinalCTA from "../components/sections/FinalCTA";
import Gallery from "../components/sections/Gallery";
import Hero from "../components/sections/Hero";
import Stats from "../components/sections/Stats";
import Testimonials from "../components/sections/testimonials";
import WhyChoose from "../components/sections/WhyChoose";

const Home = () => {
    return (
        <>

            <Navbar />
            <Hero />
            <Stats />
            <Featured />
            <AdventureCategories />
            <WhyChoose />
            <Gallery />
            <Testimonials />
            <FinalCTA />
            <Footer />


        </>
    );
};

export default Home;