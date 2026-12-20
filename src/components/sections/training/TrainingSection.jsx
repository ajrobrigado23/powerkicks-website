import ScrollRevealText from "../../animations/ScrollRevealText.jsx";

const definitions = [
    {
        question: "What is kyorugi?",
        answer: "Kyorugi is taekwondo sparring. Students wear protective gear and practice timing, distance, and composure with a partner.",
    },
    {
        question: "What is poomsae?",
        answer: "Poomsae is a taekwondo form, a set sequence of movements that develops balance, control, and rhythm.",
    },
];

const steps = [
    {
        title: "Find your footing.",
        description: "Warm up with light footwork. Practice moving in different directions while keeping your balance.",
    },
    {
        title: "Match the rhythm.",
        description: "Work with a partner in a guided drill. Notice how the distance between you changes as you both move.",
    },
    {
        title: "Put it into practice.",
        description: "In coach-supervised sparring, bring your footwork and timing together. After each round, take one piece of feedback into the next.",
    },
];

export default function TrainingSection() {
    return (
        <section
            aria-labelledby="training-title"
            className="grid gap-y-12 bg-[#EAE8DF] px-page-gutter py-14
                       text-[clamp(0.95rem,1.15vw,1.125rem)] text-[#333333]
                       tablet:grid-cols-[repeat(2,minmax(0,1fr))_clamp(32%,26.5em,40%)]
                       tablet:gap-x-10 tablet:gap-y-[clamp(4rem,8vw,8rem)] tablet:py-[8rem]"
        >
            <div className="tablet:col-span-2">
                <p className="text-xs font-bold tracking-wider text-[#666666] uppercase">On the mat</p>
                <h2
                    id="training-title"
                    className="mt-4 text-[clamp(2.875rem,12.2cqw,3.125rem)] leading-[0.90] font-semibold
                               tracking-[-0.020em] text-[#000000] tablet:text-[clamp(2.75rem,5.6vw,6rem)]"
                >
                    How we train at <span className="block text-[#666666]">powerkicks</span>
                </h2>
                <ScrollRevealText
                    className="mt-12 max-w-[22em] text-[clamp(1.25rem,0.8981rem_+_1.4327vw,2.1875rem)]
                               tracking-wide leading-[1.2] font-semibold text-[#000000]"
                >
                    Kyorugi brings together footwork, timing, and control. Training starts with how you move on your own,{" "}
                    <span className="text-[#666666]">then builds toward moving with a partner.</span>
                </ScrollRevealText>
            </div>

            <div>
                <h3 className="text-xs font-bold tracking-wider text-[#666666] uppercase">
                    Taekwondo explained
                </h3>
                <dl className="mt-4 space-y-8">
                    {definitions.map(({ question, answer }) => (
                        <div key={question}>
                            <dt className="text-lg font-bold text-[#171A18] desktop:text-2xl">{question}</dt>
                            <ScrollRevealText as="dd" className="mt-2 max-w-[44ch] leading-normal">
                                {answer}
                            </ScrollRevealText>
                        </div>
                    ))}
                </dl>
            </div>

            <ol role="list" className="grid gap-y-8 tablet:col-span-3 tablet:grid-cols-subgrid
                                      tablet:grid-rows-[auto_auto_1fr] tablet:gap-y-2">
                {steps.map(({ title, description }, index) => (
                    <li
                        key={title}
                        className="grid content-start gap-y-2 tablet:row-span-3 tablet:grid-rows-subgrid"
                    >
                        <span
                            aria-hidden="true"
                            className="text-[clamp(3rem,5.25vw,4.75rem)] leading-none font-semibold text-[#A61B1B]"
                        >
                            {String(index + 1).padStart(2, "0")}.
                        </span>
                        <h3 className="text-lg font-bold text-[#171A18] desktop:text-xl">{title}</h3>
                        <ScrollRevealText className="max-w-[44ch] leading-normal">
                            {description}
                        </ScrollRevealText>
                    </li>
                ))}
            </ol>
        </section>
    );
}
