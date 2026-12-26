import { lazy, Suspense, useState } from "react";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import SmoothScrollProvider from "./components/animations/SmoothScrollProvider.jsx";
import PageLoader from "./components/layout/PageLoader.jsx";
import usePageLoader from "./hooks/usePageLoader.js";
import Home from "./pages/Home.jsx";


/*
    IMPORTANT TIPS - (When using React + GSAP)
    1. ❌ Don’t animate elements that mount/unmount
    2. ✅ Animate stable elements and change state inside them
 */

const Schedule = lazy(() => import("./pages/Schedule.jsx"));
const Gallery = lazy(() => import("./pages/Gallery.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const News = lazy(() => import("./pages/News.jsx"));
const NewsArticle = lazy(() => import("./pages/NewsArticle.jsx"));

const App = () => {
    const [routeElement, setRouteElement] = useState(null);
    const { phase, markEntranceComplete, startFade, finishExit } = usePageLoader(routeElement);
    const playHeroEntrance = phase === "fading" || phase === "done";

    return (
        // Wrapped my app with react router, so that my website can show different pages depending on the url
        <BrowserRouter>
            <SmoothScrollProvider>
                {phase !== "done" && <PageLoader phase={phase} onEntranceComplete={markEntranceComplete} onFadeStart={startFade} onExit={finishExit} />}
                <Suspense fallback={phase === "done" ? <span role="status" className="sr-only">Loading page…</span> : null}>
                    <div ref={setRouteElement} inert={phase !== "done"}>
                        <Routes>
                            <Route element={<div className="wide-page-gutter"><Outlet /></div>}>
                                <Route path="/" element={<Home playHeroEntrance={phase === "done"} playVideo={playHeroEntrance} />} />
                                <Route path="/schedule" element={<Schedule playHeroEntrance={playHeroEntrance} />} />
                                <Route path="/gallery" element={<Gallery entranceReady={phase === "done"} />} />
                                <Route path="/contact" element={<Contact playHeroEntrance={playHeroEntrance} />} />
                            </Route>
                            <Route path="/news" element={<News playHeroEntrance={playHeroEntrance} />} />
                            <Route path="/news/:slug" element={<NewsArticle />} />
                        </Routes>
                    </div>
                </Suspense>
            </SmoothScrollProvider>
        </BrowserRouter>

    )
}
export default App;
