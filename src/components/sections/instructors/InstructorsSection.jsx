import CoachProfile from "./CoachProfile.jsx";
import { coaches } from "./coaches.js";
import ScrollRevealText from "../../animations/ScrollRevealText.jsx";

export default function InstructorsSection() {
    return (
        <section
            aria-labelledby="instructors-title"
            className="grid gap-y-[clamp(3.5rem,9vw,12rem)] text-[clamp(0.95rem,1.15vw,1.125rem)] bg-black px-page-gutter
                       py-[clamp(3.5rem,7vw,8rem)] text-white
                       tablet:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]
                       tablet:gap-x-[clamp(2rem,3.25vw,5rem)]"
        >
            <header
                className="grid items-end gap-y-12 tablet:col-span-2 tablet:gap-x-10 tablet:gap-y-5
                           tablet:grid-cols-[minmax(0,1fr)_clamp(32%,calc(26.5*clamp(0.95rem,1.15vw,1.125rem)),40%)]"
            >
                <div>
                    <p className="text-xs font-bold tracking-wider text-[#7F7F7F] uppercase">
                        Instructors
                    </p>
                    <h2
                        id="instructors-title"
                        className="mt-4 text-[clamp(2.75rem,5.6vw,6rem)] leading-[0.94]
                                   font-semibold tracking-[-0.02em]"
                    >
                        Who’s in your <span className="block text-[#7F7F7F]">corner?</span>
                    </h2>
                </div>
                <ScrollRevealText className="max-w-[60ch] leading-normal">
                    Meet the Powerkicks coaches who guide your training. From your first kick,
                    they help you sharpen your technique and build confidence on and off the mat.
                </ScrollRevealText>
            </header>

            {coaches.map((coach, index) => (
                <CoachProfile key={coach.name} coach={coach} number={index + 1} />
            ))}
        </section>
    );
}
