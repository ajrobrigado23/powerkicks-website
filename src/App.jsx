import { lazy, Suspense, useLayoutEffect, useRef, useState } from "react";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import SmoothScrollProvider from "./components/animations/SmoothScrollProvider.jsx";
import PageLoader from "./components/layout/PageLoader.jsx";
import usePageLoader from "./hooks/usePageLoader.js";
import usePageTransition from "./hooks/usePageTransition.js";
import Home from "./pages/Home.jsx";


const Schedule = lazy(() => import("./pages/Schedule.jsx"));
const Gallery = lazy(() => import("./pages/Gallery.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const News = lazy(() => import("./pages/News.jsx"));
const NewsArticle = lazy(() => import("./pages/NewsArticle.jsx"));

function RouteReady({ onReady }) {
    useLayoutEffect(onReady, [onReady]);
    return null;
}

function PageShell() {
    const lenisRef = useRef(null);
    const [routeElement, setRouteElement] = useState(null);
    const { phase, markEntranceComplete, startFade, finishExit } = usePageLoader(routeElement);
    const { displayed, stage, overlay, content, onReady } = usePageTransition(phase === "done", lenisRef);
    const entranceReady = phase === "done" && stage !== "waiting";
    const playHeroEntrance = phase === "fading" || entranceReady;

    return (
        <SmoothScrollProvider lenisRef={lenisRef}>
            {phase !== "done" && <PageLoader phase={phase} onEntranceComplete={markEntranceComplete} onFadeStart={startFade} onExit={finishExit} />}
            <div aria-hidden="true" ref={overlay} className="pointer-events-none fixed inset-0 z-[2147483647] bg-black opacity-0" />
            <div ref={content} tabIndex={-1} inert={phase !== "done" || stage === "covering" || stage === "waiting"} className="outline-none">
                <Suspense fallback={phase === "done" ? <span role="status" className="sr-only">Loading page…</span> : null}>
                    <div ref={setRouteElement}>
                        <Routes location={displayed}>
                            <Route element={<div className="wide-page-gutter"><Outlet /></div>}>
                                <Route path="/" element={<Home playHeroEntrance={entranceReady} playVideo={playHeroEntrance} />} />
                                <Route path="/schedule" element={<Schedule playHeroEntrance={playHeroEntrance} />} />
                                <Route path="/gallery" element={<Gallery entranceReady={entranceReady} />} />
                                <Route path="/contact" element={<Contact playHeroEntrance={playHeroEntrance} />} />
                            </Route>
                            <Route path="/news" element={<News playHeroEntrance={playHeroEntrance} />} />
                            <Route path="/news/:slug" element={<NewsArticle />} />
                        </Routes>
                        <RouteReady onReady={onReady} />
                    </div>
                </Suspense>
            </div>
        </SmoothScrollProvider>
    );
}

export default function App() {
    return <BrowserRouter><PageShell /></BrowserRouter>;
}
