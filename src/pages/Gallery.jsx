import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "react-responsive";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useCompactNavbar from "../hooks/useCompactNavbar.js";
import NavBar from "../components/layout/NavBar.jsx";
import SiteFooter from "../components/layout/SiteFooter.jsx";
import GalleryStrip from "../components/sections/gallery/GalleryStrip.jsx";

function MobileGalleryHeader() {
    const headerRef = useRef(null);
    const compactNavigationRef = useCompactNavbar(headerRef, () => Math.min(500, ScrollTrigger.maxScroll(window) / 2));

    return (
        <header ref={headerRef} className="relative">
            <NavBar compactNavigationRef={compactNavigationRef} />
        </header>
    );
}

export default function Gallery() {
    const sectionRef = useRef(null);
    const isMobileGallery = useMediaQuery({ query: "(width < 768px)" });
    const [navScrolled, setNavScrolled] = useState(false);

    useEffect(() => {
        if (isMobileGallery) {
            // Measure the scroll range after the photo column and footer have mounted.
            ScrollTrigger.refresh(true);
            return;
        }
        const observer = new IntersectionObserver(([entry]) => {
            setNavScrolled(entry.boundingClientRect.bottom <= 0);
        });
        observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, [isMobileGallery]);

    return (
        <>
            {isMobileGallery ? <MobileGalleryHeader /> : <header><NavBar navScrolled={navScrolled} /></header>}
            <main>
                <GalleryStrip sectionRef={sectionRef} />
            </main>
            {isMobileGallery && <SiteFooter theme="dark" sectionRef={sectionRef} />}
        </>
    );
}
