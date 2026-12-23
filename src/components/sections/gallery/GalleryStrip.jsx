import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { galleryImages } from "./gallery.js";
import "./gallery-strip.css";

export default function GalleryStrip({ sectionRef }) {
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

    return (
        <section ref={sectionRef} aria-labelledby="gallery-title" className="gallery-strip bg-white text-black">
            <div className="gallery-stage">
                <div className="gallery-info grid grid-cols-2 items-end gap-3 px-page-gutter tablet:grid-cols-[1fr_auto_1fr]">
                    <h1 id="gallery-title" className="text-[clamp(2.5rem,6vw,7rem)] max-[768px]:text-[clamp(2.5rem,10vw,4rem)] leading-none font-semibold tracking-tight uppercase">Gallery</h1>
                    <p className="col-span-full row-start-2 text-xs font-medium uppercase max-[768px]:hidden tablet:col-span-1 tablet:col-start-2 tablet:row-start-1 tablet:text-sm motion-reduce:hidden">
                        Scroll more to explore <span ref={progressRef} className="ms-2 inline-block w-[5ch] text-end font-bold whitespace-nowrap tabular-nums">00%</span>
                    </p>
                    <p className="max-[768px]:hidden col-start-2 row-start-1 text-right text-xs leading-tight font-bold uppercase tablet:col-start-3 tablet:text-sm">
                        More gallery<br />last year
                    </p>
                </div>
                <div className="gallery-track px-page-gutter" ref={trackRef}>
                    {galleryImages.map(({ id, src, alt, centerPercentage, orientation }, index) => (
                        <figure key={id} data-orientation={orientation}>
                            <img src={src} alt={alt} loading={index === 0 ? "eager" : "lazy"}
                                 decoding="async" style={{ objectPosition: `center ${centerPercentage}` }} />
                            <figcaption className="mt-2 flex justify-between gap-2 text-[0.60rem] font-semibold tracking-widest uppercase">
                                <span>Powerkicks training</span>
                                <span>{String(id).padStart(2, "0")}</span>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}
