import BrandCarousel from "./BrandCarousel.jsx";

const brands = [
    // Account for the transparent padding in each logo asset.
    { name: "Kukkiwon", logo: "/logo/kukkiwon.png", size: 92 },
    { name: "Philippine Taekwondo Association", logo: "/logo/pta-logo-black.png", size: 114 },
    { name: "Robinsons Malls", logo: "/logo/robinson-logo.png", size: 84 },
    { name: "WalterMart", logo: "/logo/waltermart-logo.png", size: 122 },
    { name: "World Taekwondo", logo: "/logo/world-taekwondo.png", size: 132 },
    { name: "District Imus", logo: "/logo/district-logo.png", size: 112 },
    { name: "Shift", logo: "/logo/shift-logo.png", size: 72 },
    { name: "Kix", logo: "/logo/kix-logo.png", size: 86 },
    { name: "Kwon", logo: "/logo/kwon-logo.png", size: 140 },
    { name: "Adidas", logo: "/logo/adidas-logo.png", size: 88 },
];

export default function BrandSection() {
    return (
        <section aria-label="Partners and affiliations" className="w-full py-6 max-phone:pb-5">
            <BrandCarousel brands={brands} />
        </section>
    );
}
