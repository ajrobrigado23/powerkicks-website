import { useState } from "react";
import { scheduleImages } from "./schedule.js";
import "./schedule-hero.css";

const classPhotos = scheduleImages.filter(({ id }) => id === 1 || id === 2);

export default function ScheduleHero({ marqueeRef }) {
    const [classPhoto] = useState(() => classPhotos[Math.floor(Math.random() * classPhotos.length)]);

    return (
        <section aria-labelledby="schedule-title" className="pt-[clamp(7rem,8vw,14rem)] pb-10 text-white max-[650px]:flex max-[650px]:flex-col">
            <div className="grid gap-y-7 px-page-gutter tablet:grid-cols-12 tablet:gap-x-6">
                <div data-schedule-label className="text-xs leading-snug font-medium uppercase tablet:col-span-5">
                    <p>On the mat</p>
                    <h1 id="schedule-title">Weekly schedule</h1>
                </div>
                <div data-schedule-copy className="grid gap-[1.25em] tracking-wide text-[clamp(1.25rem,0.8981rem_+_1.4327vw,2.1875rem)] leading-[1.20] font-semibold tablet:col-span-7">
                    <p>
                        Every day, somewhere in Cavite, we’re on the mat. Find your time to train in{" "}
                        <span className="text-[#7F7F7F]">Dasmariñas, General Trias, or Imus.</span>
                    </p>
                    <p>
                        Find a class that fits your day, whether it’s your first time on the mat or part of your weekly
                        routine. Some Powerkicks branches{" "}
                        <span className="text-[#7F7F7F]">offer two or three sessions on select days.</span>
                    </p>
                </div>
            </div>
            <div ref={marqueeRef} className="mt-[clamp(2.5rem,2vw,6rem)] overflow-hidden max-[650px]:order-first max-[650px]:mt-0 max-[650px]:mb-6">
                <div data-marquee-entrance>
                    <div aria-hidden="true" className="schedule-class-track flex w-max font-bold">
                        {[0, 1].map((copy) => (
                            <div key={copy} className="schedule-class-group">
                                <span className="font-extrabold">Schedule</span>
                                <img src={classPhoto.src} alt="" style={{ objectPosition: `center ${classPhoto.centerPercentage}` }} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
