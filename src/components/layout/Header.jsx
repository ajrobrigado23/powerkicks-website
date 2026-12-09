import NavBar from "./NavBar.jsx";
import HeroSection from "../sections/hero/HeaderSection.jsx";
import { forwardRef } from "react";

const Header = forwardRef(({ navScrolled, playHeroEntrance, videoSectionRef }, ref) => {
    return (
        <header ref={ref} className="relative w-full bg-white">
            <NavBar navScrolled={navScrolled} />
            <HeroSection playEntrance={playHeroEntrance} videoSectionRef={videoSectionRef} />
        </header>
    );
});

Header.displayName = "Header";
export default Header;
