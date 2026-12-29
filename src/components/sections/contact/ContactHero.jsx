import ContactInformation from "./ContactInformation.jsx";
import { privacy, terms } from "../../../data/footer.js";

const headingClass = "mb-4 text-[0.65rem] font-medium desktop:mb-6";

export default function ContactHero() {
    return (
        <section aria-labelledby="contact-title" className="grid min-h-dvh grid-rows-[auto_1fr_auto] gap-y-8 px-page-gutter phone:grid-cols-[auto_1fr] phone:grid-rows-[1fr_auto] phone:gap-x-3 tablet:grid-cols-[0.82fr_1fr] tablet:gap-x-[8vw] pt-[clamp(5rem,12svh,10rem)] phone:pt-[clamp(6rem,17svh,12rem)] pb-6">
            <h1 id="contact-title" className="pb-6 phone:pb-0 self-end text-[clamp(2.5rem,6vw,7rem)] leading-none font-semibold tracking-[-0.04em] overflow-hidden uppercase phone:row-start-2">
                <span className="block">Contact</span>
            </h1>
            <div className="col-span-full grid self-start gap-y-8 phone:row-start-1 text-[clamp(1rem,1.15vw,1.25rem)] leading-relaxed font-light tablet:grid-cols-[0.82fr_1fr] tablet:gap-x-[8vw]">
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
            <div data-contact-credits className="flex flex-wrap items-end justify-between mt-12 gap-3 self-end text-[clamp(0.55rem,1.694cqw,0.60rem)] font-medium uppercase phone:col-start-2 tablet:mt-0">
                <p>Made by Albert Robrigado</p>
                <p className="text-end font-semibold">All rights reserved<br />Powerkicks Taekwondo</p>
            </div>
        </section>
    );
}
