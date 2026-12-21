import scheduleImgOne from "../../../assets/images/schedule-images/schedule-image-1.webp";
import scheduleImgTwo from "../../../assets/images/schedule-images/schedule-image-2.webp";
import scheduleImgThree from "../../../assets/images/schedule-images/schedule-image-4.webp";
import scheduleImgFour from "../../../assets/images/schedule-images/schedule-image-3.webp";
import scheduleImgFive from "../../../assets/images/schedule-images/schedule-image-5.webp";

export const scheduleImages = [
    {
        id: 1,
        src: scheduleImgOne,
        alt: "Powerkicks training image 1",
        centerPercentage: "70%",
    },
    {
        id: 2,
        src: scheduleImgTwo,
        alt: "Powerkicks training image 2",
        centerPercentage: "20%",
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
        centerPercentage: "40%",
    },
    {
        id: 5,
        src: scheduleImgFive,
        alt: "Powerkicks training image 5",
        centerPercentage: "30%",
    }
];

const allBelts = "All belt categories (from White Belt to Black Belt)";

export const scheduleAddress = [
    {
        id: "dasmarinas",
        imageId: 3,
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
        imageId: 4,
        name: "Robinson General Trias",
        address: "A. Soriano Highway, EPZA-Bacao Diversion Road, Barangay Tejero, General Trias, Cavite",
        sessions: [
            { day: "Saturday", start: "11:30am", end: "2:30pm", level: allBelts },
            { day: "Sunday", start: "11:30am", end: "2:30pm", level: allBelts },
        ],
    },
    {
        id: "bucandala",
        imageId: 5,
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
