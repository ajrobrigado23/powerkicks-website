import { Fragment, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scheduleAddress, scheduleImages } from "./schedule.js";
import "./schedule-branch-cards.css";

const branchSchedules = scheduleAddress.map((branch) => ({
    ...branch,
    trainingPhoto: scheduleImages.find((image) => image.id === branch.imageId),
}));

export default function ScheduleBranchCards() {
    const sectionRef = useRef(null);

    useGSAP(() => {
        const media = gsap.matchMedia();
        media.add("(width < 56.25rem) and (prefers-reduced-motion: no-preference)", () => {
            const lastCard = sectionRef.current.querySelector(".branch-card:last-of-type");
            const measure = () => lastCard.style.setProperty("--branch-height", lastCard.offsetHeight + "px");
            measure();
            const observer = new ResizeObserver(measure);
            observer.observe(lastCard);
            return () => {
                observer.disconnect();
                lastCard.style.removeProperty("--branch-height");
            };
        });
        media.add("(min-width: 56.25rem) and (prefers-reduced-motion: no-preference)", () => {
            const cards = [...sectionRef.current.querySelectorAll("article")];
            const measure = () => {
                cards.forEach((card) => {
                    card.style.setProperty("--branch-height", card.offsetHeight + "px");
                });
                // On short viewports the timetable needs to scroll before it can stick.
                const first = cards[0];
                const table = first.querySelector("table");
                const lastCell = table.rows[table.rows.length - 1].cells[0];
                const textBottom = table.offsetTop + table.offsetHeight - parseFloat(getComputedStyle(lastCell).paddingBottom);
                first.classList.toggle("branch-needs-flow", textBottom > window.innerHeight);
            };
            measure();
            cards.forEach((card, index) => {
                // The markers stay in document flow while the cards stick to the viewport.
                const arrival = card.previousElementSibling;
                const nextArrival = card.nextElementSibling;
                const panel = card.firstElementChild;
                gsap.timeline({
                    scrollTrigger: {
                        trigger: arrival,
                        start: "bottom top",
                        endTrigger: nextArrival,
                        end: "bottom top",
                        scrub: true,
                    },
                }).fromTo(panel, { scale: 1 }, {
                    scale: 0.78, duration: 1, ease: "power2.out",
                    ...((index === 0 || index === cards.length - 1) && { rotation: -1.6, y: "1.2vw" }),
                }, 0).to(card.querySelector(".branch-shade"), {
                    opacity: 0.18, duration: 1, ease: "none",
                }, 0);
            });

            const observer = new ResizeObserver(() => ScrollTrigger.refresh(true));
            cards.forEach((card) => observer.observe(card));
            ScrollTrigger.addEventListener("refreshInit", measure);
            return () => {
                observer.disconnect();
                ScrollTrigger.removeEventListener("refreshInit", measure);
                cards.forEach((card) => card.style.removeProperty("--branch-height"));
                cards[0].classList.remove("branch-needs-flow");
            };
        });
        return () => media.revert();
    }, { scope: sectionRef });

    return (
        <section ref={sectionRef} aria-label="Training schedules by branch" className="branch-schedules relative isolate">
            {branchSchedules.map(({ id, name, address, sessions, trainingPhoto }, index) => (
                <Fragment key={id}>
                    {/* The gap gives the outgoing card time to recede before the next one enters. */}
                    <div className="branch-transition" aria-hidden="true" />
                    <article aria-labelledby={`branch-${id}`} className="branch-card">
                        <div className={`branch-panel px-page-gutter ${index === 1 ? "bg-[#EAE8DF]" : "bg-white"}`}>
                            {/* Image */}
                            <img className="aspect-[2/1] w-full object-cover tablet:aspect-[3.2/1] tablet:max-h-[40svh] tablet:w-3/4"
                                 style={{ objectPosition: `center ${trainingPhoto.centerPercentage}` }}
                                 src={trainingPhoto.src} alt={trainingPhoto.alt}
                                 loading="lazy" decoding="async" />
                            {/* Heading */}
                            <h2 id={`branch-${id}`} className="mt-5 text-[clamp(2.5rem,5.6vw,6rem)] leading-none font-semibold tracking-tight">
                                {name}
                            </h2>
                            {/* Address */}
                            <p className="mt-3 font-semibold text-[#666666]">{address}</p>

                            {/* Table */}
                            <table aria-labelledby={`branch-${id}`} className="branch-table mt-[clamp(2rem,5vw,6rem)] w-full text-left tablet:mt-[clamp(2rem,5svh,6rem)]">
                                <thead><tr>{["Training day", "Session time", "Belt level"].map((label) => (
                                    <th key={label} scope="col">{label}</th>
                                ))}</tr></thead>
                                <tbody>{sessions.map(({ day, start, end, level }) => (
                                    <tr key={`${day}-${start}`}>
                                        <th scope="row" className="font-medium">{day}</th>
                                        <td className="font-bold text-[#333333]">
                                            <span className="tablet:hidden">Session time · </span>{start} – {end}
                                        </td>
                                        <td className="text-base"><span className="tablet:hidden">Belt level · </span>{level}</td>
                                    </tr>
                                ))}</tbody>
                            </table>

                            <div aria-hidden="true" className="branch-shade pointer-events-none absolute inset-0 bg-black opacity-0" />
                        </div>
                    </article>
                </Fragment>
            ))}
            <div className="branch-transition" aria-hidden="true" />
        </section>
    );
}
