import TextReveal from "../../animations/TextReveal.jsx";
import { scheduleAddress } from "./schedule.js";
import ScheduleDay from "./ScheduleDay.jsx";

export default function TrainingScheduleDetails({ className, location }) {
    const sessions = scheduleAddress.find((branch) => branch.id === location)?.sessions ?? [];
    const days = [...new Set(sessions.map(({ day }) => day))];
    return (
        <>
            <TextReveal
                as="h4"
                type="words"
                triggerOnScroll
                scrollStart="top 85%"
                className="text-[clamp(0.90rem,1.25vw,1.25rem)] leading-[0.9] font-bold uppercase pb-10"
                duration={1.2}
                delay={0.3}
                stagger={0.07}
            >
                Training Schedule
            </TextReveal>

            <div className={className}>
                {days.map((day) => (
                    <div key={day} className={`flex flex-col min-w-[120px] ${location === "gentri" && day === "Sunday" ? "mr-[10%] min-[751px]:mr-0 min-[1246px]:mr-[25%]" : ""}`}>
                        {sessions.filter((session) => session.day === day).map(({ start, end, level }, index) => (
                            <ScheduleDay key={start} day={index === 0 ? day : undefined} category={level}>
                                {start.slice(0, -2)}<span className="text-sm font-light">{start.slice(-2)}</span>
                                {" - "}
                                {end.slice(0, -2)}<span className="text-sm font-light">{end.slice(-2)}</span>
                            </ScheduleDay>
                        ))}
                    </div>
                ))}
            </div>
            <TextReveal
                as="h4"
                type="words"
                triggerOnScroll
                scrollStart="top 85%"
                className="py-20"
                duration={0.40}
                stagger={0.025}
            >
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
                industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the
                librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to
                make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the
                leap into electronic typesetting, remaining essentially unchanged.
            </TextReveal>

        </>

    );
}