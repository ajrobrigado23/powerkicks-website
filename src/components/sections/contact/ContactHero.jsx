import ContactInformation from "./ContactInformation.jsx";
import { privacy, terms } from "../../../data/footer.js";

const headingClass = "mb-4 text-[0.65rem] font-medium desktop:mb-6";

export default function ContactHero() {
    return (
        <section aria-labelledby="contact-title" className="flex min-h-dvh flex-col px-page-gutter pt-[clamp(6rem,17svh,12rem)] pb-6">
            <div className="grid gap-y-8 text-[clamp(1rem,1.15vw,1.25rem)] leading-relaxed font-light tablet:grid-cols-[0.82fr_1fr] tablet:gap-x-[8vw]">
                <div className="max-w-[40ch]">
                    <h2 className={headingClass}>Agreeing on our terms</h2>
                    <p data-contact-copy>Have a question about training at Powerkicks? Get in touch by email or visit our main gym in Imus. You can also read our terms and privacy policy here.</p>
                </div>
                <div className="grid gap-[clamp(1.25rem,3svh,3rem)]">
                    <div>
                        <h2 className={headingClass}>Information</h2>
                        <ContactInformation />
                    </div>
                    <div>
                        <h2 className={headingClass}>Terms of Service</h2>
                        <p data-contact-copy>{terms}</p>
                    </div>
                    <div>
                        <h2 className={headingClass}>Privacy Policy</h2>
                        <p data-contact-copy>{privacy}</p>
                    </div>
                </div>
            </div>
            <div className="mt-auto grid gap-3 pt-8 text-xs font-medium uppercase tablet:grid-cols-[0.82fr_1fr] tablet:items-end tablet:gap-x-[8vw]">
                <h1 id="contact-title" className="text-[clamp(2.5rem,6vw,7rem)] leading-none font-semibold tracking-[-0.04em] overflow-hidden">
                    <span className="block">Contact</span>
                </h1>
                <div data-contact-credits className="flex flex-wrap items-end justify-between gap-3">
                    <p>Made by Albert Robrigado</p>
                    <p className="text-end font-semibold">All rights reserved<br />Powerkicks Taekwondo</p>
                </div>
            </div>
        </section>
    );
}
