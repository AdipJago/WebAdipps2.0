
import { Component } from "react";
import { createRoot } from "react-dom/client";

import SmoothScroll from "./components/SmoothScroll";
import InteractiveBackground from "./components/InteractiveBackground";
import ScrollBlurShield from "./components/ScrollBlurShield";
import ScrollReveal from "./components/ScrollReveal";
import Parallax from "./components/Parallax";
import TiltCard from "./components/TiltCard";
import TouchEffects from "./components/TouchEffects";
import GalleryFlip from "./components/GalleryFlip";
import CursorTrail from "./components/CursorTrail";

const root = document.documentElement;

// Animasi website tetap aktif
root.dataset.fx = "on";

// Hanya animasi pembuka dokumenter yang dinonaktifkan
root.dataset.intro = "done";

const revealAllFallback = () =>
  document.querySelectorAll("[data-reveal], [data-reveal-text]")
    .forEach((el) => el.classList.add("is-visible"));

class Safe extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(err) {
    console.warn("[fx] animasi dinonaktifkan:", err);
    revealAllFallback();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function App() {
  return (
    <Safe>
      <InteractiveBackground />
      <ScrollBlurShield />
      <SmoothScroll />
      <ScrollReveal />
      <Parallax />
      <TiltCard />
      <TouchEffects />
      <GalleryFlip />
      <CursorTrail />
    </Safe>
  );
}

function mount() {
  const host = document.createElement("div");
  host.id = "fx-root";
  document.body.appendChild(host);

  createRoot(host).render(<App />);

  setTimeout(() => {
    if (!window.__fxRevealReady) revealAllFallback();
  }, 3500);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", mount);
} else {
  mount();
}
