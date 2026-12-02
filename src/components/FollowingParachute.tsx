"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";

export function FollowingParachute() {
  const anchor = useRef<HTMLDivElement>(null);
  const flyer = useRef<HTMLDivElement>(null);
  const [following, setFollowing] = useState(false);

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setFollowing(!preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!following) return;
    let frame = 0;
    let currentX: number | undefined;
    let currentY: number | undefined;
    let disposed = false;
    const render = () => {
      frame = 0;
      if (disposed || !anchor.current || !flyer.current) return;
      const rect = anchor.current.getBoundingClientRect();
      const start = rect.top + window.scrollY;
      const mobile = innerWidth <= 760;
      const progress = Math.max(0, Math.min(1, (scrollY - start + innerHeight * .24) / Math.max(1, document.documentElement.scrollHeight - innerHeight - start)));
      const released = rect.top < innerHeight * .24;
      const width = released ? rect.width * (mobile ? .7 : .8) : rect.width;
      // Once it reaches the upper viewport, follow the reader near the edge.
      const targetY = released ? innerHeight * (.24 + progress * .18) : rect.top;
      const edgeX = innerWidth - width - (mobile ? 6 : 30);
      const blend = Math.min(1, Math.max(0, (innerHeight * .24 - rect.top) / 240));
      const targetX = Math.max(0, Math.min(innerWidth - width, rect.left + (edgeX - rect.left) * blend + Math.sin(progress * Math.PI * 4) * (mobile ? 5 : 18) * blend));
      currentX = currentX === undefined ? targetX : currentX + (targetX - currentX) * .12;
      currentY = currentY === undefined ? targetY : currentY + (targetY - currentY) * .12;
      const node = flyer.current;
      node.style.width = `${width}px`;
      node.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) rotate(${Math.sin(progress * Math.PI * 5) * 4}deg)`;
      node.style.opacity = `${1 - blend * .45}`;
      node.style.visibility = "visible";
      if (Math.abs(currentX - targetX) + Math.abs(currentY - targetY) > .2) frame = requestAnimationFrame(render);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(render); };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.documentElement);
    schedule();
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [following]);

  const art = <Image className="poster-parachutist-art" src="/images/poster/parachutist.png" alt="" width={1199} height={1312} sizes="(max-width: 760px) 190px, 28vw" priority />;
  return <>
    <div ref={anchor} className={`poster-parachutist parachute-anchor${following ? " is-following" : ""}`} aria-hidden="true">{art}</div>
    {following && createPortal(<div ref={flyer} className="following-parachute" aria-hidden="true">{art}</div>, document.body)}
  </>;
}
