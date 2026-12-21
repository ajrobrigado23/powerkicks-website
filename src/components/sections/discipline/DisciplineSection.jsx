import ScrollRevealText from "../../animations/ScrollRevealText.jsx";
import { locations } from "../location/locations.js";

const stats = [
    {
        value: String(locations.length).padStart(2, "0"),
        label: "Training locations",
        description: "Powerkicks offers taekwondo classes at three locations across Cavite, serving students in Dasmariñas, General Trias, and Imus.",
    },
    {
        value: "1000+",
        label: "Taekwondo practitioners",
        description: "Our Cavite community grows with every class, as beginners and black belts train side by side.",
    },
];

export default function DisciplineSection() {
    return (
        <section
            aria-labelledby="discipline-title"
            className="grid gap-12 bg-black px-page-gutter pt-24 pb-24
                       text-[clamp(0.95rem,1.15vw,1.125rem)] text-[#E7E7DB]
                       tablet:grid-cols-[minmax(0,1fr)_clamp(32%,26.5em,40%)] tablet:grid-rows-[repeat(3,auto)]
                       tablet:gap-x-32 tablet:gap-y-2 tablet:pb-38 tablet:pt-38"
        >
            <div className="tablet:row-span-3 tablet:grid tablet:grid-rows-subgrid">
                <h2 id="discipline-title" className="text-xs font-semibold tracking-widest text-[#FFFFFF]">
                    Discipline defines everything.
                </h2>

                <div className="mt-10 max-w-full space-y-8 tracking-wide
                                text-[clamp(1.25rem,0.8981rem_+_1.4327vw,2.1875rem)] leading-[1.20] font-medium
                                tablet:row-span-2 tablet:mt-0 tablet:grid tablet:grid-rows-subgrid tablet:space-y-0
                                tablet:max-w-[20em]">
                    <ScrollRevealText className="tablet:pt-10" start="top 90%">
                        At Powerkicks, discipline begins in the moment after a missed kick. You listen to your coach,
                        reset your stance,{" "}
                        <span className="text-[#7F7F7F]">and give the next attempt your full attention.</span>
                    </ScrollRevealText>

                    <ScrollRevealText className="tablet:pt-12">
                        Over time, that habit reaches beyond the mat. A difficult lesson at school or a frustrating
                        day at work becomes a little easier to face{" "}
                        <span className="text-[#7F7F7F]">when you know how to pause, adjust, and try again.</span>
                    </ScrollRevealText>
                </div>
            </div>

            <div className="tablet:row-span-3 tablet:grid tablet:grid-rows-subgrid">
                <h3 className="text-xs font-semibold tracking-widest text-[#FFFFFF]">About Powerkicks Taekwondo</h3>

                <dl className="mt-8 space-y-12 tablet:row-span-2 tablet:mt-0 tablet:grid tablet:grid-rows-subgrid tablet:space-y-0">
                    {stats.map(({ value, label, description }) => (
                        <div key={label} className="group flex flex-col gap-3 tablet:first:pt-8 tablet:last:pt-12">
                            <dt className="text-3xl font-semibold text-[#E7E7DB]">{label}</dt>
                            <dd className="order-first text-[clamp(3rem,5.25vw,4.75rem)] leading-none font-semibold
                                           text-[#FBC352]">
                                {value}
                            </dd>
                            <dd className="max-w-[40ch] leading-normal font-medium group-first:max-w-[44ch] text-[#7F7F7F]">
                                <ScrollRevealText>
                                    {description}
                                </ScrollRevealText>
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
