"use client";

import { useRef, useState } from "react";
import { details, type Detail } from "./detail-data";
import { framePath, scenes } from "./scenes";
import css from "./intro.module.css";

function Crop({ item, index }: { item: Detail; index: number }) {
  if (item.cutout === "bubbles") return <span className={css.round} data-cutout="bubbles" aria-hidden="true">
    {[1, 2, 3].map(n => <img key={n} src={"/images/intro/bubble-" + n + ".png"} alt="" />)}
  </span>;
  if (item.cutout === "shelves") return <span className={css.round} data-cutout="shelves" aria-hidden="true">
    <svg viewBox="0 200 1392 1392"><use href="#article-shelves" /></svg>
  </span>;
  if (item.cutout) return <span className={css.round} data-cutout={item.cutout} aria-hidden="true">
    <img src={"/images/intro/" + item.cutout + ".png"} loading="lazy" alt="" />
  </span>;
  const [x, y, size] = item.crop;
  return <span className={css.round} aria-hidden="true">
    <img src={item.book ? "/images/intro/book.webp" : framePath(index)} loading="lazy" alt=""
      data-zoom={item.book ? "book" : index}
      style={{ width: (item.book ? 1672 : 1920) * 100 / size + "%", left: 50 - x * 100 / size + "%", top: 50 - y * 100 / size + "%" }} />
  </span>;
}

function Caption({ item }: { item: Detail }) {
  return <span className={css.detailText}>
    <strong>{item.source ? <a href={item.source}>{item.name}</a> : item.name}</strong>
    <span>{item.text.split("*").map((part, i) => i % 2 ? <em key={i}>{part}</em> : part)}</span>
  </span>;
}

export default function CloseUps({index}: {index: number}) {
  const items = details[index];
  const panel = useRef<HTMLDialogElement>(null);
  const [active, select] = useState<number | null>(null);
  const step = (n: number) => {
    panel.current?.querySelector<HTMLElement>("[data-focus-image]")?.scrollTo(0, 0);
    select(a => ((a ?? 0) + n + items.length) % items.length);
  };
  const featured = 3;
  function card(item: Detail, i: number) {
    return <li key={item.name}>
      <button className={css.lens} type="button" aria-label={"Enlarge " + item.name} aria-haspopup="dialog"
        onClick={()=> { select(i); panel.current?.showModal(); }}>
        <Crop item={item} index={index} />
      </button>
      <Caption item={item} />
    </li>;
  }
  return <div className={css.detailGroup} data-closeups={index}>
    <ul className={css.details} aria-label={"Details from " + scenes[index].name}>
      {items.slice(0, featured).map(card)}
    </ul>
    {items.length > featured && <details className={css.more}>
      <summary>
        <span>Show {items.length - featured} more details</span>
        <span>Show fewer details</span>
      </summary>
      <ul className={css.details} aria-label={"More details from " + scenes[index].name}>
        {items.slice(featured).map((item,i) => card(item, i + featured))}
      </ul>
    </details>}
    <dialog ref={panel} className={css.loupe} aria-label={"Close-ups from " + scenes[index].name}
      onClose={()=>select(null)} onClick={e=>{
        if (e.target === e.currentTarget || (e.target as HTMLElement).closest("a")) panel.current?.close();
      }}
      onKeyDown={e=>{
        if(e.key==="ArrowRight" || e.key==="ArrowLeft") { e.preventDefault();step(e.key==="ArrowRight" ? 1 : -1); }
      }}>
      <div className={css.loupePanel}>
        <div className={css.modalBar}>
          <span>{scenes[index].name}</span>
          <button type="button" aria-label="Close detail" onClick={()=>panel.current?.close()}>Close ×</button>
        </div>
        <div className={css.magnified} data-focus-image="" aria-live="polite" aria-atomic="true">
          {active !== null && <><Crop key={active} item={items[active]} index={index} /><Caption item={items[active]} /></>}
        </div>
        <div className={css.modalBar}>
          <button type="button" onClick={()=>step(-1)}>← Previous</button>
          <span data-count="">{(active ?? 0)+1} / {items.length}</span>
          <button type="button" onClick={()=>step(1)}>Next →</button>
        </div>
      </div>
    </dialog>
  </div>;
}
