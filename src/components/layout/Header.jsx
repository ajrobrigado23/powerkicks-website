import NavBar from "./NavBar.jsx";
import HeroSection from "../sections/hero/HeaderSection.jsx";
import { forwardRef } from "react";

const Header = forwardRef((props, ref) => {

    const { navScrolled, playHeroEntrance } = props;

    return (
        <>
            <header ref={ref} className="relative w-full min-h-screen tablet:h-screen tablet:overflow-hidden">
                <NavBar navScrolled={navScrolled}/>
                <HeroSection playEntrance={playHeroEntrance} />
            </header>
        </>
    );
});

Header.displayName = "Header";
export default Header;
