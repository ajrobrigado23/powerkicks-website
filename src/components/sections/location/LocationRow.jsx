export default function LocationRow({ location, isActive, indicator, ...buttonProps }) {
    return (
        <button
            {...buttonProps}
            type="button"
            className={`flex w-full cursor-pointer items-center justify-between gap-4 py-8 text-start
                        focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#B91C1C]
                        motion-safe:transition-colors ${isActive ? "text-black" : "text-[#666666]"}`}
        >
            <span className="grid gap-y-2">
                <span className="text-2xl leading-tight font-medium tablet:text-4xl">{location.title}</span>
                <span className="text-sm leading-normal">{location.address}</span>
            </span>
            {indicator}
        </button>
    );
}
