import kikoImg from "../../../assets/images/coach-kiko.webp";
import andyImg from "../../../assets/images/coach-andy.webp";
import brigidthImg from "../../../assets/images/coach-brigidth.webp";

const fundamentalsTraining = [
    {
        label: "Classes led",
        description: "Beginner taekwondo · All-belt training",
    },
    {
        label: "What you’ll practice",
        description: "Finding your balance, holding a steady stance, and kicking with control.",
    },
];

export const coaches = [
    {
        name: "Francisco SA. Robrigado",
        image: kikoImg,
        alt: "Coach Kiko",
        shortName: "Kiko",
        title: "Head Coach",
        year: "2026",
        role: "Leads Powerkicks with years of experience in taekwondo instruction, mentoring students with discipline, precision, and character.",
        achievements: "Produced students who earned medals in competitions and helped shape athletes who entered respected schools and institutions.",
        trainingDetails: fundamentalsTraining,
    },
    {
        name: "Andy Gacilos",
        image: andyImg,
        alt: "Coach Andy",
        shortName: "Andy",
        title: "Assistant Coach",
        year: "2022",
        role: "Supports training sessions and ensures proper fundamentals are applied consistently.",
        achievements: "Produced students who earned medals in competitions and helped shape athletes who entered respected schools and institutions.",
        trainingDetails: fundamentalsTraining,
    },
    {
        name: "Bridgith Baraoidan",
        image: brigidthImg,
        alt: "Coach Brigidth",
        shortName: "Bridgith",
        title: "Assistant Coach",
        year: "2024",
        role: "Supports training sessions and ensures proper fundamentals are applied consistently.",
        achievements: "Produced students who earned medals in competitions and helped shape athletes who entered respected schools and institutions.",
        trainingDetails: fundamentalsTraining,
    },
];
