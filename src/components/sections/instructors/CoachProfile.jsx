import { Link } from "react-router-dom";
import ScrollRevealText from "../../animations/ScrollRevealText.jsx";
import SlideUpText from "../../animations/SlideUpText.jsx";
import EditorialPicture from "../../ui/EditorialPicture.jsx";

export default function CoachProfile({ coach, number }) {
    const { name, image, alt, shortName, title, role: bio, achievements, year, trainingDetails } = coach;
    const labelClass = "text-[clamp(0.75rem,0.675rem_+_0.2vw,0.875rem)] font-semibold tracking-wider";

    return (
        <article className="grid items-start gap-y-6 tablet:col-span-2 tablet:grid-cols-subgrid
                            tablet:grid-rows-[auto_1fr] tablet:gap-y-[clamp(1.5rem,3vw,4rem)]">
            <header className="grid gap-y-2 leading-relaxed tablet:col-start-2 tablet:row-start-1">
                <p className="text-[clamp(0.75rem,0.675rem_+_0.2vw,0.875rem)]
                              font-semibold tracking-[0.15rem] uppercase">Meet your coach</p>

                <h3 className="text-[clamp(1.625rem,1.25rem_+_1vw,2.5rem)]
                               leading-tight font-bold text-[#FBC352]">
                    {name}
                </h3>
                <p className={`${labelClass} text-[#7F7F7F]`}>{title}</p>
            </header>

            <figure className="tablet:col-start-1 tablet:row-span-2 tablet:row-start-1">
                <EditorialPicture src={image} alt={alt} className="aspect-[15/16]" />
                <figcaption className="mt-3 flex items-baseline gap-x-5
                                       text-[clamp(0.5rem,0.425rem_+_0.2vw,0.625rem)]
                                       font-semibold tracking-[0.20em] uppercase">
                    <span aria-hidden="true">{String(number).padStart(2, "0")}</span>
                    <span>Powerkicks Taekwondo</span>
                    {year && <span className="ms-auto">{year}</span>}
                </figcaption>
            </figure>

            <div className="grid min-w-0 mt-4 gap-y-12
                            text-[clamp(1rem,0.875rem_+_0.35vw,1.25rem)] leading-relaxed
                            tablet:col-start-2 tablet:row-start-2 tablet:mt-0 tablet:gap-y-[clamp(1.5rem,3vw,4rem)]">
                <ScrollRevealText className="max-w-[56ch]">{bio}</ScrollRevealText>

                {achievements && (
                    <div>
                        <h4 className={`${labelClass} text-[#7F7F7F]`}>Achievements</h4>
                        <ScrollRevealText className="mt-2 max-w-[56ch]">{achievements}</ScrollRevealText>
                    </div>
                )}

                {trainingDetails?.length > 0 && (
                    <div>
                        <h4 className={`${labelClass} text-[#7F7F7F]`}>On the mats with Coach {shortName}</h4>
                        <dl className="mt-4 grid gap-y-4 text-[clamp(1rem,0.9rem_+_0.2vw,1.125rem)]
                                       leading-snug tablet:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] tablet:gap-x-4">
                            {trainingDetails.map(({ label, description }) => (
                                <div key={label} className="grid gap-y-2 tablet:col-span-2 tablet:grid-cols-subgrid">
                                    <ScrollRevealText className="text-xl">{label}</ScrollRevealText>
                                    <ScrollRevealText as="dd" className="text-[#7F7F7F]">
                                        {description}
                                    </ScrollRevealText>
                                </div>
                            ))}
                        </dl>
                    </div>
                )}

                <Link
                    to="/schedule"
                    aria-label="View class schedule"
                    className="inline-flex min-h-11 items-center justify-self-end
                               text-[clamp(0.875rem,0.8rem_+_0.2vw,1rem)] font-bold uppercase
                               focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                    <SlideUpText isArrowRight>View class schedule</SlideUpText>
                </Link>
            </div>
        </article>
    );
}
