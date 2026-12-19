import { useState } from "react";
import FAQAccordionItem from "./FAQAccordionItem.jsx";
import { faqs } from "./faq.js";
import "./faq-heading.css";
import ScrollRevealText from "../../animations/ScrollRevealText.jsx";

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState(null);

    return (
        <section
            aria-labelledby="faq-title"
            className="grid gap-y-12 bg-black px-page-gutter py-22 text-[clamp(0.95rem,1.15vw,1.125rem)] text-white
                       tablet:grid-cols-[minmax(0,1fr)_clamp(46%,30em,55%)] tablet:gap-x-10
                       tablet:gap-y-[clamp(4rem,8vw,8rem)] tablet:pt-32 tablet:pb-40"
        >
            <header className="col-span-full">
                <p className="text-xs font-bold tracking-wider text-[#7F7F7F] uppercase">Common questions</p>
                <h2
                    id="faq-title"
                    className="mt-4 text-start text-[clamp(2.875rem,12.2cqw,3.125rem)] leading-[0.94]
                               font-semibold tracking-[-0.02em] text-balance
                               tablet:text-[clamp(4.0625rem,6.2vw,6rem)]"
                >
                    Before your{" "}
                    <span className="faq-heading-ending">
                        first <span className="text-[#7F7F7F]">class</span>
                    </span>{" "}
                    <span className="faq-heading-second block text-end">
                        Your questions, <span className="text-[#7F7F7F]">answered</span>
                    </span>
                </h2>
            </header>
            <ScrollRevealText className="max-w-[50ch] leading-relaxed font-medium text-[#7F7F7F]">
                Wondering what to wear, what to bring, or how a class works? Here’s what to expect when you step
                onto the mat at Powerkicks.
            </ScrollRevealText>
            <div className="min-w-0 divide-y divide-white/35">
                {faqs.map((item, index) => (
                    <FAQAccordionItem
                        key={item.id}
                        faq={item}
                        isOpen={openIndex === index}
                        onToggle={() => setOpenIndex(current => current === index ? null : index)}
                    />
                ))}
            </div>
        </section>
    );
}
