import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Logo from "../ui/Logo.jsx";
import Button from "../ui/Button.jsx";
import useNavigationMenu from "../../hooks/useNavigationMenu.js";
import MenuOverlay from "./MenuOverlay.jsx";
import {MENU_ITEMS} from "../../data/navigation.js";

export default function NewsArticleNavbar() {

    const {
        menuButtonRef,
        menuOpen,
        menuId,
        handleToggle,
        closeMenu,
    } = useNavigationMenu();

    return (
        <>
            <nav className="fixed inset-x-0 top-0 z-40 bg-transparent px-8 py-2">
                <div className="flex items-center justify-between">

                    {/* Back to news */}
                    <Link
                        to="/news"
                        aria-label="Back to Powerkicks news"
                        className="group inline-flex items-center gap-2 text-black"
                    >
                        <ArrowLeft
                            size={20}
                            strokeWidth={1.5}
                            className="transition-transform duration-300 group-hover:-translate-x-1"
                        />

                        <span className="text-sm font-medium uppercase tracking-wider">
                            Back to News
                        </span>
                    </Link>

                    <div className="flex items-center justify-between">

                        <div className="flex gap-6">
                            <Button
                                className="flex h-10 items-center justify-center font-bold tracking-wider leading-none text-sm uppercase"
                                padding="px-4"
                                backgroundColor="bg-[#B91C1C]"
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