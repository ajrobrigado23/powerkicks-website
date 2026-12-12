import Header from "../components/layout/Header.jsx";
import HomepageLoader from "../components/layout/HomepageLoader.jsx";
import { useRef } from "react";
import useHomepageLoader from "../hooks/useHomepageLoader.js";

import DisciplineSection from "../components/sections/discipline/DisciplineSection.jsx";
import TrainingSection from "../components/sections/training/TrainingSection.jsx";
import InstructorsSection from "../components/sections/instructors/InstructorsSection.jsx";
import LocationSection from "../components/sections/location/LocationSection.jsx";
import TestimonialSection from "../components/sections/testimonial/TestimonialSection.jsx";
import FAQSection from "../components/sections/faq/FAQSection.jsx";
import PowerkicksMarqueeSection from "../components/sections/marquee/PowerkicksMarqueeSection.jsx";
import Footer from "../components/layout/Footer.jsx";

const Home = () => {
    const headerRef = useRef(null);
    const videoSectionRef = useRef(null);
    const { phase, startFade, finishExit } = useHomepageLoader(headerRef);
    const showLoader = phase !== "done";
    const playHeroEntrance = phase === "fading" || phase === "done";

    return (
        <>
            {showLoader && <HomepageLoader phase={phase} onFadeStart={startFade} onExit={finishExit} />}

            <div className="home-page" inert={showLoader}>
                <Header
                    ref={headerRef}
                    playHeroEntrance={playHeroEntrance}
                    videoSectionRef={videoSectionRef}
                />

                <main>
                    <DisciplineSection />
                    <TrainingSection />
                    <InstructorsSection />
                    <LocationSection />
                    <TestimonialSection />
                    <FAQSection />

                    <PowerkicksMarqueeSection
                        backgroundColorBlack={true}
                        textIsBlack={false}
                    />
                </main>

                <Footer />
            </div>
        </>
    );
};

export default Home;
