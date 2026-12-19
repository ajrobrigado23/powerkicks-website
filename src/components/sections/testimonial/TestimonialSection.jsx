import TestimonialCarousel from "./TestimonialCarousel.jsx";
import { testimonials } from "./testimonials.js";
import "./testimonial-heading.css";
import ScrollRevealText from "../../animations/ScrollRevealText.jsx";

export default function TestimonialSection() {
    return (
        <section aria-labelledby="testimonials-title" className="bg-white px-page-gutter py-22 text-black tablet:py-32">
            <header className="mb-[clamp(3rem,7vw,8rem)]">
                <p className="text-xs font-bold tracking-wider text-[#666666] uppercase">Student Voices</p>
                <h2
                    id="testimonials-title"
                    className="mt-4 text-start text-[clamp(2.875rem,12.2cqw,3.125rem)] leading-[0.94]
                               font-semibold tracking-[-0.02em] text-balance max-phone:text-[clamp(1.875rem,8.9vw,2.5rem)]
                               tablet:text-[clamp(4.0625rem,calc(8.072917vw_-_3.6875rem),6rem)]"
                >
                    In their own words,{" "}
                    <span className="testimonial-heading-ending">
                        on and off the <span className="text-[#7F7F7F]">mat.</span>
                    </span>{" "}
                    <span className="testimonial-heading-second block tablet:pt-2">
                        The stories behind{" "}
                        <span className="testimonial-heading-ending">
                            their <span className="text-[#7F7F7F]">progress.</span>
                        </span>
                    </span>
                </h2>
            </header>

            <TestimonialCarousel testimonials={testimonials} />

            <ScrollRevealText className="mt-[clamp(3rem,5vw,6rem)] max-w-[76ch] text-[clamp(0.95rem,1.15vw,1.125rem)] leading-relaxed tablet:w-[58%]">
                Powerkicks Taekwondo students share what they remember from training, what challenged them,
                and what they carry into everyday life. They reflect on the moments they wanted to give up,
                the people who encouraged them to keep going, and the small victories that made every effort worthwhile.
            </ScrollRevealText>
        </section>
    );
}
