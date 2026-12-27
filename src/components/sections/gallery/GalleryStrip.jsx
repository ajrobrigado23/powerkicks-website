import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { galleryImages } from "./gallery.js";
import EditorialPicture from "../../ui/EditorialPicture.jsx";
import "./gallery-strip.css";

export default function GalleryStrip({ sectionRef, isMobile, entranceReady }) {
    const trackRef = useRef(null);
    const progressRef = useRef(null);

    useGSAP(() => {
        const media = gsap.matchMedia();
        media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
            const section = sectionRef.current;
            const track = trackRef.current;
            const counter = progressRef.current;
            const updateProgress = ({ progress }) => {
                counter.textContent = String(Math.floor(progress * 100)).padStart(2, "0") + "%";
            };
            const travel = () => track.offsetWidth - section.clientWidth;
            const measure = () => {
                section.style.setProperty("--gallery-travel", `${travel()}px`);
            };
            measure();
            gsap.to(track, {
                x: () => -travel(),
                ease: "none",
                scrollTrigger: {
                    trigger: section,
                    start: "top top",
                    end: () => `+=${travel()}`,
                    scrub: true,
                    invalidateOnRefresh: true,
                    onRefreshInit: measure,
                    onRefresh: updateProgress,
                    onUpdate: updateProgress,
                },
            });
            const observer = new ResizeObserver(() => {
                if (parseFloat(section.style.getPropertyValue("--gallery-travel")) !== travel()) {
                    ScrollTrigger.refresh();
                }
            });
            observer.observe(track);
            observer.observe(section);
            return () => {
                observer.disconnect();
                section.style.removeProperty("--gallery-travel");
            };
        });
        return () => media.revert();
    }, { scope: sectionRef });

    useGSAP(() => {
        if (!entranceReady) return;
        const media = gsap.matchMedia();
        media.add("(prefers-reduced-motion: no-preference)", () => {
            const visibleFigures = Array.from(trackRef.current.children).filter((figure) => {
                const bounds = figure.getBoundingClientRect();
                return bounds.left < window.innerWidth && bounds.right > 0
                    && bounds.top < window.innerHeight && bounds.bottom > 0;
            });
            const timeline = gsap.timeline();
            const images = visibleFigures.flatMap(figure => [...figure.querySelectorAll(".gallery-photo > img")]);
            if (images.length) {
                timeline.fromTo(images, { clipPath: "inset(100% 0 0 0)" }, {
                    clipPath: "inset(0% 0 0 0)", duration: 1.2, ease: "power3.out", stagger: 0.08, clearProps: "clipPath",
                }, 0);
            }
            const captions = visibleFigures.flatMap(figure => [...figure.querySelectorAll(".gallery-caption")]);
            const labels = sectionRef.current.querySelectorAll(".gallery-info .gallery-label");
            timeline.from([...labels, ...captions], {
                yPercent: 110, duration: 1.25, stagger: 0.08, ease: "power4.out", clearProps: "transform",
            }, 0.25);
        });
        return () => media.revert();
    }, { scope: sectionRef, dependencies: [entranceReady], revertOnUpdate: true });

    return (
        <section ref={sectionRef} aria-labelledby="gallery-title" className="gallery-strip bg-white text-black">
            <div className="gallery-stage">
                <div className="gallery-info grid grid-cols-2 items-end gap-3 px-page-gutter tablet:grid-cols-[1fr_auto_1fr]">
                    <h1 id="gallery-title" className="text-[clamp(2.5rem,6vw,7rem)] max-[768px]:text-[clamp(2.5rem,10vw,4rem)] max-[768px]:col-span-full leading-none font-semibold tracking-tight uppercase overflow-hidden"><span className="gallery-label block">Gallery</span></h1>
                    <p className="col-span-full row-start-2 text-[clamp(0.55rem,1.694cqw,0.80rem)] font-medium uppercase max-[768px]:hidden tablet:col-span-1 tablet:col-start-3 tablet:row-start-1 motion-reduce:hidden overflow-hidden">
                        <span className="gallery-label block">
                        Scroll more to explore <span ref={progressRef} className="ms-2 inline-block w-[5ch] text-end font-bold whitespace-nowrap tabular-nums">00%</span></span>
                    </p>
                    <p className="max-[768px]:hidden col-start-2 row-start-1 text-right text-[clamp(0.55rem,1.694cqw,0.80rem)] leading-tight font-bold uppercase tablet:col-start-3 overflow-hidden">
                        <span className="gallery-label block">More gallery<br />last year</span>
                    </p>
                </div>
                <div className="gallery-track px-page-gutter" ref={trackRef}>
                    {galleryImages.map(({ id, src, alt, centerPercentage, orientation }, index) => (
                        <figure key={id} data-orientation={orientation}>
                            {isMobile ? (
                                <EditorialPicture src={src} alt={alt} priority={index === 0}
                                    className="gallery-picture" objectPosition={`center ${centerPercentage}`}
                                    curtainReveal ready={entranceReady} revealOnMount={index === 0} />
                            ) : (
                                <div className="gallery-photo overflow-hidden">
                                    <img src={src} alt={alt} loading={index === 0 ? "eager" : "lazy"}
                                        decoding="async" style={{ objectPosition: `center ${centerPercentage}` }} />
                                </div>
                            )}
                            <figcaption className="mt-2 overflow-hidden text-[0.60rem] font-semibold tracking-widest uppercase">
                                <span className="gallery-caption flex justify-between gap-2">
                                    <span>Powerkicks training</span>
                                    <span>{String(id).padStart(2, "0")}</span>
                                </span>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}
