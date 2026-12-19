import NavBar from "../components/layout/NavBar.jsx";
import ScheduleHero from "../components/sections/schedule/ScheduleHero.jsx";
import Footer from "../components/layout/Footer.jsx";
import useScrollNavbar from "../hooks/useScrollNavbar.js";

export default function Schedule() {

    const { firstContainerRef, secondContainerRef, navScrolled } = useScrollNavbar();

    return (
        <div className="min-h-screen bg-black">
            <header ref={firstContainerRef} className="relative w-full">
                <NavBar navScrolled={navScrolled} isBlack lightRegister />
                <ScheduleHero ref={secondContainerRef}></ScheduleHero>
            </header>

            <main>

            </main>

            <Footer/>
        </div>
    );
}
