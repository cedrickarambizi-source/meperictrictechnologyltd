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

function ChristmasTree() {
  return (
    <svg viewBox="0 0 100 170" className="festive-tree" aria-hidden="true">
      <path d="M50 4l3 8 9 1-7 6 2 9-7-5-7 5 2-9-7-6 9-1z" fill="hsl(var(--festive-gold))" />
      <path d="M50 26L28 62h12L18 96h15L7 133h86L67 96h15L60 62h12z" fill="currentColor" />
      <path d="M36 55q14 14 28 0M28 88q22 19 44 0M18 123q32 17 64 0" fill="none" stroke="hsl(var(--festive-gold))" strokeOpacity=".5" strokeWidth=".8" />
      <path d="M45 133h10v15H45z" fill="hsl(var(--festive-gold))" fillOpacity=".6" />
      <g className="festive-tree-lights" fill="hsl(var(--festive-gold))"><circle cx="39" cy="59" r="1.8" /><circle cx="58" cy="61" r="1.8" /><circle cx="33" cy="92" r="1.8" /><circle cx="56" cy="96" r="1.8" /><circle cx="72" cy="91" r="1.8" /><circle cx="26" cy="127" r="1.8" /><circle cx="48" cy="131" r="1.8" /><circle cx="71" cy="128" r="1.8" /></g>
      <g stroke="hsl(var(--festive-gold))" strokeWidth=".8"><path d="M18 145h22v20H18z" fill="hsl(var(--festive-orange) / .6)" /><path d="M28 145v20m-10-13h22m-12-7c-14-12-12 0 0 0 12-12 14 0 0 0" fill="none" /><path d="M61 149h24v16H61z" fill="hsl(var(--festive-navy))" /><path d="M73 149v16m-12-9h24m-12-7c-12-10-12 0 0 0 12-10 12 0 0 0" fill="none" /></g>
    </svg>
  );
}

function EngineeringSkyline() {
  return <svg className="festive-skyline" viewBox="0 0 640 100" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 100V77h45V60h38v40h18V70h40V47h33v53h18V64h42v36h20V40h38v60h22V68h30V51h43v49h26V62h42v38h31V36h35v64h25V57h42v43h28V73h51v27z" fill="hsl(var(--festive-skyline))" />
    <g fill="none" stroke="hsl(var(--festive-gold))" strokeWidth="1" opacity=".5"><path d="M180 98V10h7v88m-7-79h-63l15-9h103v9h-48m-55-9l14 9 14-9 14 9 13-9 14 9 14-9 14 9M218 19v24m-3 0h6m-41-17l7 9-7 9 7 9-7 9 7 9-7 9" /><path d="M412 97V9h32v88M412 9l16-7 16 7m-32 17h32m-32 18h32m-32 18h32m-32 18h32m-16-71v88" /></g>
    <g fill="hsl(var(--festive-gold))" opacity=".18">{[58,150,263,359,482,555].map(x => <path key={x} d={`M${x} 72h3v5h-3zm8 0h3v5h-3z`} />)}</g>
  </svg>;
}

function FestiveLights() {
  return <svg className="festive-string-lights" viewBox="0 0 640 55" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 5Q320 65 640 5" fill="none" stroke="hsl(var(--festive-gold) / .4)" strokeWidth="1" />
    {Array.from({ length: 13 }, (_, i) => {
      const x = 20 + i * 50;
      const y = 5 + 60 * (x / 640) * (1 - x / 640);
      return <g key={i} className="festive-bulb" style={{ animationDelay: `${i % 4 * .4}s` }}><path d={`M${x} ${y}v7`} stroke="hsl(var(--festive-gold) / .5)" /><ellipse cx={x} cy={y + 10} rx="2.5" ry="3.5" fill="hsl(var(--festive-gold))" /></g>;
    })}
  </svg>;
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
            <FestiveLights />
            {!reduceMotion && <>
              {Array.from({ length: 18 }, (_, i) => <span key={i} className="festive-snow" style={{ left: `${(i * 37) % 100}%`, animationDelay: `${-(i % 7) * .7}s`, animationDuration: `${5 + i % 4}s` }} />)}
              {[0, 1, 2].map(i => <div key={i} className={`festive-burst festive-burst-${i}`}>{Array.from({ length: 8 }, (_, ray) => <span key={ray} style={{ transform: `rotate(${ray * 45}deg)` }} />)}</div>)}
            </>}
            <EngineeringSkyline />
            <div className="festive-tree-left"><ChristmasTree /></div>
            <div className="festive-tree-right"><ChristmasTree /></div>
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