import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import SmoothScrollProvider from "./components/animations/SmoothScrollProvider.jsx";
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

    return (
        // Wrapped my app with react router, so that my website can show different pages depending on the url
        <BrowserRouter>
            <SmoothScrollProvider>
                <Suspense fallback={<p role="status" className="p-6">Loading page…</p>}>
                    <Routes>
                        <Route element={<div className="wide-page-gutter"><Outlet /></div>}>
                            <Route path="/" element={<Home />} />
                            <Route path="/schedule" element={<Schedule />} />
                            <Route path="/gallery" element={<Gallery />} />
                            <Route path="/contact" element={<Contact />} />
                        </Route>
                        <Route path="/news" element={<News />} />
                        <Route path="/news/:slug" element={<NewsArticle />} />
                    </Routes>
                </Suspense>
            </SmoothScrollProvider>
        </BrowserRouter>

    )
}
export default App;
