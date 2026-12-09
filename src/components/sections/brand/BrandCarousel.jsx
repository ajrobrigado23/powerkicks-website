export default function BrandCarousel({ brands }) {
    return (
        <ul role="list" className="grid grid-cols-5 items-center gap-4 tablet:grid-cols-10">
            {brands.map(({ name, logo }) => (
                <li key={name} className="flex min-w-0 items-center justify-center">
                    <img
                        src={logo}
                        alt={name}
                        className="h-12 w-full max-w-24 object-contain opacity-60 grayscale transition
                                   duration-300 hover:opacity-100 hover:grayscale-0 tablet:h-16"
                        decoding="async"
                    />
                </li>
            ))}
        </ul>
    );
}
