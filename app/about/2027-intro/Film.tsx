"use client";

import { useEffect, useRef, useState } from "react";
import Glyph from "@/components/Glyph";
import { framePath, scenes, videoId } from "./scenes";
import css from "./intro.module.css";

export function Film() {
  const [play, setPlay] = useState(false);
  const screen = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (play) screen.current?.querySelector<HTMLElement>("video,iframe")?.focus({ preventScroll: true });
  }, [play]);

  return <div className={css.screen} ref={screen} id="film">
    {!play ? <button type="button" onClick={() => setPlay(true)} aria-label="Play the Deep Drinks intro, 21 seconds">
      <img src={framePath(0)} alt={scenes[0].frame} width={1920} height={1080} fetchPriority="high" />
      <span className={css.play}><Glyph name="play" /> Play intro <span>0:21</span></span>
    </button> : process.env.NEXT_PUBLIC_INTRO_PREVIEW === "1" && location.hostname === "127.0.0.1" ?
      <video autoPlay controls playsInline src="/__review/malt.mp4" aria-label="Deep Drinks intro" /> :
      <iframe title="The Deep Drinks intro" allowFullScreen allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        src={"https://www.youtube-nocookie.com/embed/" + videoId + "?autoplay=1&playsinline=1&rel=0"} />}
    <noscript><a href={"https://youtu.be/" + videoId}>Watch the intro on YouTube</a></noscript>
  </div>;
}

export function ViewFrame({ index }: { index: number }) {
  const modal = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const scene = scenes[active ?? index];
  function advance(step: number) {
    setActive(i => ((i ?? index) + step + scenes.length) % scenes.length);
  }
  return <>
    <button className={css.view} type="button" aria-haspopup="dialog"
      aria-label={"View full frame for " + scenes[index].name}
      onClick={() => { setActive(index); modal.current?.showModal(); }}>
      <svg width="16" height="16" aria-hidden="true" viewBox="0 0 16 16" fill="none">
        <path d="M1 6V1h5m4 0h5v5m0 4v5h-5m-4 0H1v-5" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      View full frame
    </button>
    <dialog className={css.modal} ref={modal} aria-label="Full frames from the intro"
      onClose={() => setActive(null)} onClick={e => { if (e.target === e.currentTarget) modal.current?.close(); }}
      onKeyDown={e => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          advance(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}>
      <div className={css.modalBar}>
        <span aria-live="polite">{scene.time} &nbsp; / &nbsp; {scene.name}</span>
        <button type="button" aria-label="Close full frame" onClick={() => modal.current?.close()}><Glyph name="close" /></button>
      </div>
      <div className={css.still} data-still="">
        {active !== null && <img width={1920} height={1080} src={framePath(active)} alt={scene.frame} />}
        {active === 1 && <span aria-hidden="true">
          <img src="/images/intro/siduri.webp" alt="" />
          <img src="/images/intro/dates.webp" alt="" />
        </span>}
        {active === 3 && <svg aria-hidden="true" viewBox="0 0 1392 2360"><use href="#article-shelves" /></svg>}
      </div>
      <div className={css.modalBar}>
        <button type="button" onClick={() => advance(-1)}><Glyph name="left" /> Previous</button>
        <span>{(active ?? index) + 1} / {scenes.length}</span>
        <button type="button" onClick={() => advance(1)}>Next <Glyph name="right" /></button>
      </div>
    </dialog>
  </>;
}
