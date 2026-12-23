import ContactHero from "../components/sections/contact/ContactHero.jsx";
import NavBar from "../components/layout/NavBar.jsx";

export default function Contact() {
    return (
        <>
            <NavBar isBlack lightRegister />
            <main className="min-h-dvh bg-black text-white">
                <ContactHero />
            </main>
        </>
    );
}
