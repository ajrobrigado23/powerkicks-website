import scheduleImgOne from "../../../assets/images/schedule-images/section-2.webp";
import scheduleImgTwo from "../../../assets/images/schedule-images/section-3.webp";
import scheduleImgThree from "../../../assets/images/schedule-images/section-4.webp";
import scheduleImgFour from "../../../assets/images/schedule-images/section-5.webp";
import scheduleImgFive from "../../../assets/images/schedule-images/section-6.webp";
import scheduleImgSix from "../../../assets/images/schedule-images/section-7.webp";
import scheduleImgSeven from "../../../assets/images/schedule-images/section-8.webp";
import scheduleImgEight from "../../../assets/images/schedule-images/section-9.webp";
import scheduleImgNine from "../../../assets/images/schedule-images/section-10.webp";
import scheduleImgTenth from "../../../assets/images/schedule-images/section-11.webp";
import scheduleImgEleventh from "../../../assets/images/schedule-images/section-1.webp";

export const scheduleImages = [
    {
        id: 1,
        src: scheduleImgOne,
        alt: "Powerkicks training image 1",
        centerPercentage: "20%",
    },
    {
        id: 2,
        src: scheduleImgTwo,
        alt: "Powerkicks training image 2",
        centerPercentage: "50%",
    },
    {
        id: 3,
        src: scheduleImgThree,
        alt: "Powerkicks training image 3",
        centerPercentage: "20%",
    },
    {
        id: 4,
        src: scheduleImgFour,
        alt: "Powerkicks training image 4",
        centerPercentage: "20%",
    },
    {
        id: 5,
        src: scheduleImgFive,
        alt: "Powerkicks training image 5",
        centerPercentage: "20%",
    },
    {
        id: 6,
        src: scheduleImgSix,
        alt: "Powerkicks training image 6",
        centerPercentage: "20%",
    },
    {
        id: 7,
        src: scheduleImgSeven,
        alt: "Powerkicks training image 7",
        centerPercentage: "20%",
    },
    {
        id: 8,
        src: scheduleImgEight,
        alt: "Powerkicks training image 8",
        centerPercentage: "20%",
    },
    {
        id: 9,
        src: scheduleImgNine,
        alt: "Powerkicks training image 9",
        centerPercentage: "20%",
    },
    {
        id: 10,
        src: scheduleImgTenth,
        alt: "Powerkicks training image 10",
        centerPercentage: "20%",
    },
    {
        id: 11,
        src: scheduleImgEleventh,
        alt: "Powerkicks training image 11",
        centerPercentage: "20%",
    },
];

const allBelts = "All belt categories (from White Belt to Black Belt)";

export const scheduleAddress = [
    {
        id: "dasmarinas",
        name: "Waltermart Dasmarinas",
        address: "KM 30 Emilio Aguinaldo Highway, Bo. Burol, Dasmariñas, Cavite",
        sessions: [
            { day: "Thursday", start: "5:00pm", end: "7:00pm", level: allBelts },
            { day: "Saturday", start: "5:00pm", end: "7:00pm", level: allBelts },
            { day: "Sunday", start: "4:00pm", end: "6:00pm", level: allBelts },
        ],
    },
    {
        id: "gentri",
        name: "Robinson General Trias",
        address: "A. Soriano Highway, EPZA-Bacao Diversion Road, Barangay Tejero, General Trias, Cavite",
        sessions: [
            { day: "Saturday", start: "11:30am", end: "2:30pm", level: allBelts },
            { day: "Sunday", start: "11:30am", end: "2:30pm", level: allBelts },
        ],
    },
    {
        id: "bucandala",
        name: "Imus Bucandala Gym",
        address: "Abundant Harvest 210, Bucandala 3 Imus, Cavite (Near Imus National Highschool)",
        sessions: [
            { day: "Monday", start: "5:00pm", end: "7:00pm", level: allBelts },
            { day: "Wednesday", start: "5:00pm", end: "7:00pm", level: allBelts },
            { day: "Friday", start: "5:00pm", end: "7:00pm", level: "Novice category starting from White Belt to Blue Belt" },
            { day: "Friday", start: "7:30pm", end: "9:30pm", level: "Advance category starting from Red Belt to Black Belt" },
        ],
    },
];
