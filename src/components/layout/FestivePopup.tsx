import { useEffect, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { Dialog, DialogPortal, DialogClose, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import logo from "@/assets/logo.jpeg";
import WelcomePopup from "./WelcomePopup";
import "./festive-popup.css";

export const FESTIVE_SESSION_KEY = "mep-festive-2027-seen";
export const FESTIVE_DURATION = 4000;
export const isFestiveSeason = (now = new Date()) => now < new Date(2027, 0, 6);

function ChristmasTree({ small = false }: { small?: boolean }) {
  return (
    <svg viewBox="0 0 100 150" className={small ? "festive-tree festive-tree-small" : "festive-tree"} aria-hidden="true">
      <path d="M50 4l3 8 9 1-7 6 2 9-7-5-7 5 2-9-7-6 9-1z" fill="var(--festive-gold)" />
      <path d="M50 26L28 62h12L18 96h15L7 133h86L67 96h15L60 62h12z" fill="currentColor" />
      <path d="M50 37L36 60m14 12L28 95m22 12l-30 24" fill="none" stroke="var(--festive-gold)" strokeOpacity=".4" strokeWidth="1" />
      <path d="M45 133h10v15H45z" fill="var(--festive-gold)" fillOpacity=".6" />
      <g fill="var(--festive-orange)"><circle cx="47" cy="59" r="3" /><circle cx="59" cy="86" r="3" /><circle cx="37" cy="116" r="3" /></g>
      <g fill="var(--festive-gold)"><circle cx="39" cy="88" r="2" /><circle cx="66" cy="117" r="2" /></g>
    </svg>
  );
}

function SeasonalGreeting() {
  const [open, setOpen] = useState(() => {
    try { return !sessionStorage.getItem(FESTIVE_SESSION_KEY); } catch { return true; }
  });
  const [secondsLeft, setSecondsLeft] = useState(4);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    // A session marker is intentionally browser-scoped, not persisted user data.
    try { sessionStorage.setItem(FESTIVE_SESSION_KEY, "true"); } catch { /* Storage can be unavailable in private browsers. */ }
    const timer = window.setTimeout(() => setOpen(false), FESTIVE_DURATION);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open || !reduceMotion) return;
    const timer = window.setInterval(() => setSecondsLeft(value => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [open, reduceMotion]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogPortal>
        <DialogPrimitive.Overlay className="festive-overlay" />
        <DialogPrimitive.Content className="festive-popup" data-reduced-motion={reduceMotion ? "true" : "false"}>
          <div className="festive-decorations" aria-hidden="true">
            {!reduceMotion && <>
              {Array.from({ length: 18 }, (_, i) => <span key={i} className="festive-snow" style={{ left: `${(i * 37) % 100}%`, animationDelay: `${-(i % 7) * .7}s`, animationDuration: `${5 + i % 4}s` }} />)}
              {[0, 1, 2].map(i => <div key={i} className={`festive-burst festive-burst-${i}`}>{Array.from({ length: 8 }, (_, ray) => <span key={ray} style={{ transform: `rotate(${ray * 45}deg)` }} />)}</div>)}
            </>}
            <div className="festive-trees"><ChristmasTree small /><ChristmasTree /><ChristmasTree small /></div>
          </div>
          <div className="festive-content">
            <div className="festive-topline">
              <img src={logo} alt="MEP Erictric Technology Ltd" className="h-10 w-40 rounded-md object-contain object-left" />
              <DialogClose className="festive-close" aria-label="Close festive popup"><X className="h-5 w-5" /></DialogClose>
            </div>
            <p className="festive-kicker">Season’s greetings · 2027</p>
            <DialogTitle className="festive-title">Merry Christmas &amp; Happy New Year <span>2027!</span></DialogTitle>
            <div className="festive-rule" />
            <DialogDescription className="festive-message">Warm wishes from all of us at MEP Erictric Technology Ltd. Thank you for your trust, and here's to building more together in the new year.</DialogDescription>
            <p className="festive-signature">MEP ERICTRIC <span>TECHNOLOGY LTD</span></p>
          </div>
          <div className="festive-progress" aria-hidden="true"><div className="festive-progress-fill" style={reduceMotion ? { animation: "none", transform: `scaleX(${secondsLeft / 4})` } : undefined} /></div>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}

export default function FestivePopup() {
  return isFestiveSeason() ? <SeasonalGreeting /> : <WelcomePopup />;
}