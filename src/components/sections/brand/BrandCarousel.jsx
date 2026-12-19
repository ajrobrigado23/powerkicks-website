import "./BrandCarousel.css";

export default function BrandCarousel({ brands }) {
    return (
        <div className="brand-carousel-viewport">
            <div className="brand-carousel-track">
                {[false, true].map((duplicate) => (
                    <ul
                        key={duplicate ? "duplicate" : "original"}
                        role="list"
                        aria-hidden={duplicate ? true : undefined}
                        className="brand-carousel-list"
                    >
                        {brands.map(({ name, logo, size }) => (
                            <li key={name} className="brand-carousel-item h-18 max-phone:h-14">
                                <img
                                    src={logo}
                                    alt={duplicate ? "" : name}
                                    style={{ "--brand-logo-size": `${size}px` }}
                                    className="brand-carousel-logo w-[min(24vw,var(--brand-logo-size))]
                                               max-phone:w-[min(18cqw,calc(var(--brand-logo-size)*0.8))]
                                               opacity-60 grayscale transition duration-300
                                               hover:opacity-100 hover:grayscale-0"
                                    decoding="async"
                                />
                            </li>
                        ))}
                    </ul>
                ))}
            </div>
        </div>
    );
}
