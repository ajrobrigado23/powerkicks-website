import SlideUpText from "../../animations/SlideUpText.jsx";
import "./LocationPreview.css";

export default function LocationPreview({ id, location }) {
    return (
        <div id={id} className="grid gap-y-8">
            <div className="aspect-video overflow-hidden bg-black/5 desktop:aspect-auto desktop:h-[380px]">
                <img
                    key={location.id}
                    src={location.image}
                    alt={location.title}
                    loading="lazy"
                    decoding="async"
                    className="block size-full object-cover motion-safe:animate-[location-photo-in_200ms_ease-out]"
                />
            </div>
            <p className="text-sm leading-normal font-semibold ">{location.description}</p>
            <a
                href={location.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Get directions to ${location.title}`}
                className="-mt-2 inline-flex items-center justify-self-end rounded-full bg-[#B91C1C]
                           text-xs font-bold text-white uppercase
                           focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
            >
                <SlideUpText isButton padding="px-4 py-3">Get Directions</SlideUpText>
            </a>
        </div>
    );
}
