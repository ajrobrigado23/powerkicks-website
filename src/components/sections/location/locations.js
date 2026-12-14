import waltermartDasma from "../../../assets/images/waltermart-dasma-gym.webp";
import robinsonGenTri from "../../../assets/images/rob-gen-tri.webp";
import imusMainGym from "../../../assets/images/imus-gym.webp";

export const locations = [
    {
        id: 1,
        image: waltermartDasma,
        title: "Waltermart Dasmariñas",
        address: "KM 30 Emilio Aguinaldo Highway, Bo. Burol, Dasmariñas, Cavite",
        description:
            "If you're looking for disciplined, experienced, and high-quality taekwondo coaches, you're in the right place.",
    },
    {
        id: 2,
        image: robinsonGenTri,
        title: "Robinson General Trias",
        address: "A. Soriano Highway, EPZA-Bacao Diversion Road, Barangay Tejero, General Trias, Cavite",
        description:
            "Train in a structured environment with coaches focused on discipline, consistency, and student growth.",
    },
    {
        id: 3,
        image: imusMainGym,
        title: "Imus Bucandala Main Gym",
        address: "Abundant Harvest 210, Bucandala 3 Imus, Cavite (Near Imus National Highschool)",
        description:
            "A supportive training space for beginners and competitive students who want strong fundamentals.",
    },
].map((location) => ({
    ...location,
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(location.address)}`,
}));
