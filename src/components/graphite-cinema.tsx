import { useLayoutEffect, useState, type CSSProperties } from "react";
import "./graphite-cinema.css";

const KEY = "nil-graphite-cinema-v5-seen";
const letters = [..."NİL MOBİLYA"];
export function GraphiteCinema() {
  // Default to hidden on SSR and hydration so returning visitors never see a black overlay flash.
  const [visible, setVisible] = useState(false);
  useLayoutEffect(() => {
    const force = new URLSearchParams(window.location.search).get("intro") === "1";
    if (
  window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 1099px), (pointer: coarse)").matches ||
  (!force && sessionStorage.getItem(KEY))
) {
  setVisible(false);
  return;
}
    setVisible(true);
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      sessionStorage.setItem(KEY, "1");
      setVisible(false);
      window.dispatchEvent(new Event("nil:intro-finished"));
    };
    const timeout = window.setTimeout(finish, 4700);
    return () => { done = true; window.clearTimeout(timeout); };
  }, []);
  if (!visible) return null;
  return (
    <div className="nil-cinema" role="presentation" onAnimationEnd={(event) => {
      if (event.target === event.currentTarget && event.animationName === "nil-cinema-exit") {
        sessionStorage.setItem(KEY, "1"); setVisible(false); window.dispatchEvent(new Event("nil:intro-finished"));
      }
    }}>
      <div className="nil-cinema__flow nil-cinema__flow--a" />
      <div className="nil-cinema__flow nil-cinema__flow--b" />
      <div className="nil-cinema__flow nil-cinema__flow--c" />
      <div className="nil-cinema__beam" /><div className="nil-cinema__shade" />
      <div className="nil-cinema__center">
        <div className="nil-cinema__mark">N</div>
        <div className="nil-cinema__brand" aria-label="NİL MOBİLYA">
          {letters.map((letter, i) => letter === " " ? <span key={i} className="nil-cinema__space" /> :
            <span key={i} aria-hidden="true" className="nil-cinema__letter" style={{"--spread": `${(i-4.5)*7}px`} as CSSProperties}>{letter}</span>)}
        </div>
        <div className="nil-cinema__line" /><div className="nil-cinema__tag">FORM · MALZEME · ZAMANSIZLIK</div>
      </div>
      <button type="button" className="nil-cinema__skip" onClick={() => {sessionStorage.setItem(KEY, "1");setVisible(false);window.dispatchEvent(new Event("nil:intro-finished"));}}>GEÇ</button>
    </div>
  );
}
