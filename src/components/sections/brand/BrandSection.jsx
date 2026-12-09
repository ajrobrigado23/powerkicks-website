import BrandCarousel from "./BrandCarousel.jsx";

const brands = [
    { name: "Kukkiwon", logo: "/logo/kukkiwon.png" },
    { name: "Philippine Taekwondo Association", logo: "/logo/pta-logo-black.png" },
    { name: "Robinsons Malls", logo: "/logo/robinson-logo.png" },
    { name: "WalterMart", logo: "/logo/waltermart-logo.png" },
    { name: "World Taekwondo", logo: "/logo/world-taekwondo.png" },
    { name: "District Imus", logo: "/logo/district-logo.png" },
    { name: "Shift", logo: "/logo/shift-logo.png" },
    { name: "Kix", logo: "/logo/kix-logo.png" },
    { name: "Kwon", logo: "/logo/kwon-logo.png" },
    { name: "Adidas", logo: "/logo/adidas-logo.png" },
];

export default function BrandSection() {
    return (
        <section aria-label="Partners and affiliations" className="w-full px-page-gutter py-6">
            <BrandCarousel brands={brands} />
        </section>
    );
}
