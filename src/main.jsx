import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import "lenis/dist/lenis.css";
import './index.css'
import App from './App.jsx'

// register the scroll trigger plugin
gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(SplitText);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
