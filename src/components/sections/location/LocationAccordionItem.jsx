import { useId } from "react";
import { Minus, Plus } from "lucide-react";
import LocationPreview from "./LocationPreview.jsx";
import LocationRow from "./LocationRow.jsx";

export default function LocationAccordionItem({ location, isOpen, onToggle }) {
    const panelId = useId();
    const Indicator = isOpen ? Minus : Plus;

    return (
        <div>
            <h3>
                <LocationRow
                    location={location}
                    isActive={isOpen}
                    indicator={<Indicator aria-hidden="true" className="size-6 shrink-0" />}
                    aria-controls={panelId}
                    aria-expanded={isOpen}
                    onClick={onToggle}
                />
            </h3>
            <div
                id={panelId}
                inert={!isOpen}
                className={`grid motion-safe:transition-[grid-template-rows] motion-safe:duration-300
                            ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
                <div className="min-h-0 overflow-hidden">
                    <div className="pb-6">
                        <LocationPreview location={location} />
                    </div>
                </div>
            </div>
        </div>
    );
}
