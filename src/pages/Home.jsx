import Header from "../components/layout/Header.jsx";
import { useRef } from "react";

import DisciplineSection from "../components/sections/discipline/DisciplineSection.jsx";
import TrainingSection from "../components/sections/training/TrainingSection.jsx";
import InstructorsSection from "../components/sections/instructors/InstructorsSection.jsx";
import LocationSection from "../components/sections/location/LocationSection.jsx";
import TestimonialSection from "../components/sections/testimonial/TestimonialSection.jsx";
import FAQSection from "../components/sections/faq/FAQSection.jsx";
import SiteFooter from "../components/layout/SiteFooter.jsx";

const Home = ({ playHeroEntrance, playVideo }) => {
    const headerRef = useRef(null);
    const faqPanelRef = useRef(null);
    const videoSectionRef = useRef(null);

    return (
        <div className="home-page">
            <Header
                ref={headerRef}
                playVideo={playVideo}
                playHeroEntrance={playHeroEntrance}
                videoSectionRef={videoSectionRef}
            />

            <main>
                <DisciplineSection />
                <TrainingSection />
                <InstructorsSection />
                <LocationSection />
                <TestimonialSection />
                <div ref={faqPanelRef} className="bg-black phone:motion-safe:min-h-dvh motion-safe:[overflow-anchor:none]">
                    <FAQSection />
                </div>
            </main>

            <SiteFooter sectionRef={faqPanelRef} />
        </div>
    );
};

export default Home;
