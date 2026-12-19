import { Minus, Plus } from "lucide-react";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

export default function FAQAccordionItem({ faq, isOpen, onToggle }) {
    const contentRef = useRef(null);
    const answerId = `faq-answer-${faq.id}`;

    useGSAP(() => {
        gsap.to(contentRef.current, {
            height: isOpen ? "auto" : 0,
            duration: isOpen ? 0.55 : 0.45,
            ease: isOpen ? "power3.out" : "power3.inOut",
            overwrite: "auto",
        });
    }, [isOpen]);

    return (
        <article className="py-6 first:pt-0 last:pb-0">
            <h3>
                <button
                    type="button"
                    onClick={onToggle}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    className="flex w-full items-start justify-between gap-4 text-left
                               text-[clamp(1.25rem,1.72vw,1.875rem)] leading-snug font-semibold"
                >
                    {faq.question}
                    <span aria-hidden="true" className="relative flex size-6 shrink-0 items-center justify-center">
                        <Plus strokeWidth={1.8} className={`absolute transition-all duration-300 ${isOpen ? "scale-75 opacity-0" : "scale-100 opacity-100"}`} />
                        <Minus strokeWidth={1.8} className={`absolute transition-all duration-300 ${isOpen ? "scale-100 opacity-100" : "scale-75 opacity-0"}`} />
                    </span>
                </button>
            </h3>
            <div data-takeover-answer id={answerId} ref={contentRef} aria-hidden={!isOpen} className="overflow-hidden" style={{ height: 0 }}>
                <p className="pt-4 leading-relaxed text-[#7F7F7F]">{faq.answer}</p>
            </div>
        </article>
    );
}
