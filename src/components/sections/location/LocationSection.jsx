import { useId, useState } from "react";
import LocationAccordionItem from "./LocationAccordionItem.jsx";
import LocationPreview from "./LocationPreview.jsx";
import LocationRow from "./LocationRow.jsx";
import { locations } from "./locations.js";
import ScrollRevealText from "../../animations/ScrollRevealText.jsx";

export default function LocationSection() {
    const previewId = useId();
    const [activeIndex, setActiveIndex] = useState(0);
    const [openId, setOpenId] = useState(null);
    const activeLocation = locations[activeIndex];

    return (
        <section
            aria-labelledby="locations-title"
            className="grid gap-y-12 bg-[#EAE8DF] px-page-gutter py-22 text-black
                       text-[clamp(0.95rem,1.15vw,1.125rem)]
                       tablet:tablet:grid-cols-[minmax(0,1fr)_clamp(46%,30em,55%)]
                       tablet:gap-x-10 tablet:gap-y-[clamp(4rem,8vw,8rem)] tablet:py-32"
        >
            <header className="grid items-end gap-y-12 tablet:col-span-2 tablet:grid-cols-subgrid">
                <div>
                    <p className="text-xs font-bold tracking-wider text-[#666666] uppercase">Our Locations</p>
                    <h2
                        id="locations-title"
                        className="mt-4 text-[clamp(2.875rem,12.2cqw,3.125rem)] leading-[0.94]
                                   font-semibold tracking-[-0.02em] tablet:text-[clamp(2.75rem,5.6vw,6rem)]"
                    >
                        Where we train{" "}
                        <span className="block">in <span className="text-[#666666]">Cavite.</span></span>
                    </h2>
                </div>
                <ScrollRevealText className="leading-[1.2]">
                    Meet the Powerkicks coaches who guide your training. From your first kick, they help you sharpen
                    your technique and build confidence on and off the mat.
                </ScrollRevealText>
            </header>

            <div className="hidden items-start desktop:col-span-2 desktop:grid desktop:grid-cols-subgrid">
                <ul role="list" className="divide-y divide-black/15 border-b border-black/15">
                    {locations.map((location, index) => (
                        <li key={location.id} className="first:[&>button]:pt-0">
                            <LocationRow
                                location={location}
                                isActive={activeIndex === index}
                                aria-pressed={activeIndex === index}
                                aria-controls={previewId}
                                onClick={() => setActiveIndex(index)}
                                onPointerEnter={({pointerType}) => {
                                    if (pointerType === "mouse") setActiveIndex(index);
                                }}
                            />
                        </li>
                    ))}
                </ul>
                <LocationPreview id={previewId} location={activeLocation}/>
            </div>

            <div className="divide-y divide-black/15 border-b border-black/15 tablet:col-span-2 desktop:hidden">
                {locations.map((location) => (
                    <LocationAccordionItem
                        key={location.id}
                        location={location}
                        isOpen={openId === location.id}
                        onToggle={() => setOpenId((currentId) => currentId === location.id
                            ? null
                            : location.id)}
                    />
                ))}
            </div>
        </section>
    );
}
