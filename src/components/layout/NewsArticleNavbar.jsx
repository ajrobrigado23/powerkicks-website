import { Link } from "react-router-dom";
import Button from "../ui/Button.jsx";
import useNavigationMenu from "../../hooks/useNavigationMenu.js";
import MenuOverlay from "./MenuOverlay.jsx";
import {MENU_ITEMS} from "../../data/navigation.js";
import SlideUpText from "../animations/SlideUpText.jsx";

export default function NewsArticleNavbar({ overlay = false }) {

    const {
        menuButtonRef,
        menuOpen,
        menuId,
        handleToggle,
        closeMenu,
    } = useNavigationMenu();

    return (
        <>
            <nav className={`inset-x-0 top-0 bg-transparent px-page-gutter py-4 ${overlay ? "absolute z-10 text-white" : "relative"}`}>
                <div className="flex items-center justify-between">

                    {/* Back to news */}
                    <Link
                        to="/news"
                        aria-label="Back to Powerkicks news"
                    >
                        <button className="uppercase font-bold text-sm">
                            <SlideUpText
                                isArrowLeft={true}
                            >
                                Back to news
                            </SlideUpText>
                        </button>
                    </Link>

                    <div className="flex items-center justify-between">

                        <div className="flex gap-3 phone:gap-6">
                            <Button
                                className="flex h-10 items-center justify-center font-bold rounded-full tracking-wider leading-none text-sm uppercase"
                                padding="px-4 py-3"
                                backgroundColor="bg-[#A61B1B]"
                            >
                                Get Free Trial
                            </Button>

                            <Button
                                className="flex h-10 cursor-pointer flex-col items-center justify-center"
                                ref={menuButtonRef}
                                onClick={handleToggle}
                                aria-label="Toggle menu"
                                aria-expanded={menuOpen}
                                aria-controls={menuId}
                                isMenu={true}
                            >
                                Menu
                            </Button>
                        </div>
                    </div>

                </div>
            </nav>

            {/* Dropdown section */}
            <MenuOverlay
                id={menuId}
                isOpen={menuOpen}
                onClose={closeMenu}
                triggerRef={menuButtonRef}
                items={MENU_ITEMS}
            />
        </>
    );
}