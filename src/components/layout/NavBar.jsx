import SlideUpText from "../animations/SlideUpText.jsx";
import {useRef} from "react";
import{ gsap } from "gsap";
import {useGSAP} from "@gsap/react";
import Button from "../ui/Button.jsx";
import { Link } from "react-router-dom";
import Logo from "../ui/Logo.jsx";
import { MENU_ITEMS } from "../../data/navigation.js";
import MenuOverlay from "./MenuOverlay.jsx";
import useNavigationMenu from "../../hooks/useNavigationMenu.js";

export default function NavBar({
                                   navScrolled,
                                   isBlack = false,
                                   lightRegister = false,
                                   compactNavigationRef,
                                   animateOnMount = true,
                               }) {
    
    const navigationRef = useRef(null);

    const {
        menuButtonRef,
        menuOpen,
        menuId,
        handleToggle,
        closeMenu,
    } = useNavigationMenu();

    // Reveal the navbar content when the navbar mounts.
    useGSAP(() => {
        if (!animateOnMount || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        gsap.fromTo(
            [".nav-text-inner", ".nav-button-inner", "[aria-label='Toggle menu'] > span"],
            {
                yPercent: 110,
            },
            {
                yPercent: 0,
                duration: 1.25,
                stagger: 0.08,
                ease: "power4.out",
                delay: 0.25,
            }
        );
    }, { scope: navigationRef, dependencies: [animateOnMount], revertOnUpdate: true });

    // External link attributes.
    const getLinkProps = (item) => {
        if (!item.external) return {};

        return {
            target: "_blank",
            rel: "noreferrer noopener",
        };
    };

    // Render internal and external navigation links.
    const renderMenuLink = (item, onClick) => {
        if (!item.external) {
            return (
                <Link
                    to={item.to ?? item.href}
                    onClick={onClick}
                >
                    {item.label}
                </Link>
            );
        }

        return (
            <a
                href={item.href}
                onClick={onClick}
                {...getLinkProps(item)}
            >
                {item.label}
            </a>
        );
    }

    const registerButton = lightRegister ? (
        <Link to="/contact" aria-label="Register now"
              className="flex items-center justify-center rounded-full bg-white text-sm font-bold tracking-wider text-[#000000] uppercase focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current">
            <SlideUpText isButton padding="px-4 py-3" isColorWhite={false}>Register now</SlideUpText>
        </Link>
    ) : (
        <Button
            className="flex rounded-full items-center justify-center font-bold tracking-wider text-sm uppercase"
            padding="px-4 py-3"
        >
            Register now
        </Button>
    );

    const compactMenuClassName = "text-black px-[0.70rem] py-[0.65rem] bg-[#dee2e6] rounded-4xl";
    const renderMenuButton = (className) => (
        <Button
            className={`overflow-hidden max-[901px]:flex flex-col justify-center items-center gap-1 cursor-pointer ${className}`}
            onClick={(event) => {
                menuButtonRef.current = event.currentTarget;
                handleToggle();
            }}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            isMenu={true}
        >
            Menu
        </Button>
    );

    return(
        <>
            <nav
                id="main-nav"
                ref={navigationRef}
                className={`${compactNavigationRef ? "absolute z-41" : "fixed z-40"} top-0 left-0 w-full`}
            >
                <div className="nav-mask overflow-hidden">
                    <div
                        className={
                            `nav-inner w-full
                            ${isBlack ? 'text-white' : 'text-black'} 
                            ${navScrolled ? "py-4 bg-transparent" : `py-2 ${isBlack ? 'bg-black' : 'bg-white'}`}
                        `}
                    >
                        <div className="flex h-full items-center justify-between">
                            <div
                                className={`font-bold text-2xl ms-page-gutter uppercase tracking-wider ${
                                    navScrolled && "hidden"
                                }`}
                            >
                                <div className="nav-text-reveal overflow-hidden">
                                    <div className="nav-text-inner">
                                        <Link
                                            to="/"
                                            aria-label="Go to Powerkicks homepage"
                                            className="inline-flex"
                                        >
                                            <Logo isBlack={isBlack} />
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            <ul
                                className={`nav-links ms-auto me-[8rem] flex font-bold text-[0.70rem] uppercase tracking-wide gap-8 max-[1100px]:text-[0.65rem] max-[901px]:hidden ${
                                    navScrolled && "hidden"
                                }`}
                            >
                                {MENU_ITEMS.slice(0, 4).map((item) => (
                                    <li key={item.label} className="nav-text-reveal overflow-hidden">
                                        <div className="nav-text-inner">
                                            <SlideUpText>
                                                {renderMenuLink(item)}
                                            </SlideUpText>
                                        </div>
                                    </li>
                                ))}
                            </ul>

                            <div
                                className={`overflow-hidden max-[901px]:ml-auto max-[901px]:me-4 ${
                                    navScrolled ? "ml-auto me-2" : "me-page-gutter hidden min-[575px]:block"
                                }`}
                            >
                                <div className="nav-button-inner">
                                    {registerButton}
                                </div>
                            </div>

                            {renderMenuButton(`me-page-gutter ${navScrolled ? compactMenuClassName : "hidden"}`)}
                        </div>
                    </div>

                </div>
            </nav>

            {compactNavigationRef && (
                <nav
                    ref={compactNavigationRef}
                    aria-label="Quick navigation"
                    inert
                    className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-end py-4"
                >
                    <div className="me-2 overflow-hidden max-[901px]:me-4">
                        <div data-compact-register className="pointer-events-auto">
                            <Link to="/contact" aria-label="Register now"
                                  className="flex items-center justify-center rounded-full bg-[#B91C1C] text-sm font-bold tracking-wider text-[#FFFFFF] uppercase focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current">
                                <SlideUpText isButton padding="px-4 py-3" isColorWhite>Register now</SlideUpText>
                            </Link>
                        </div>
                    </div>
                    <div className="me-page-gutter overflow-hidden">
                        <div data-compact-menu className="pointer-events-auto flex">
                            {renderMenuButton(compactMenuClassName)}
                        </div>
                    </div>
                </nav>
            )}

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
