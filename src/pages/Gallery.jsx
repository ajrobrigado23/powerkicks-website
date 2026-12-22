import { useEffect, useRef, useState } from "react";
import NavBar from "../components/layout/NavBar.jsx";
import GalleryStrip from "../components/sections/gallery/GalleryStrip.jsx";

export default function Gallery() {
    const sectionRef = useRef(null);
    const [navScrolled, setNavScrolled] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            setNavScrolled(entry.boundingClientRect.bottom <= 0);
        });
        observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <>
            <header><NavBar navScrolled={navScrolled} /></header>
            <main>
                <GalleryStrip sectionRef={sectionRef} />
            </main>
        </>
    );
}
