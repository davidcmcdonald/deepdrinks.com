"use client";

import { useState } from "react";
import Glyph from "@/components/Glyph";
import drinks from "./drinks.json";
import css from "./intro.module.css";

// Centre lines and shelf heights in the original 1392 × 2360 artwork.
const shelves = [11, 10, 11, 10, 11, 11, 10, 11].map(count =>
  Array.from({length: count}, (_, col) => 44 + (col + .5) * 1304 / count)
).concat([[350, 474, 599, 889, 1080, 1265], [302, 455, 998, 1139, 1272]]);
const locations = shelves.flatMap((xs, row) =>
  xs.map(x => ({ x, y: 230 + row * 225, shelf: row + 1 })));
const image = "/images/intro/cabinet.webp";
function timeLabel(seconds: number) {
  return new Date(seconds * 1000).toISOString().slice(seconds >= 3600 ? 11 : 14, 19);
}

export default function Cabinet() {
  const [selected, select] = useState(0);
  const drink = drinks[selected];
  const { x, y, shelf } = locations[selected];
  function step(delta: number) {
    select(i => (i + delta + drinks.length) % drinks.length);
  }

  return <aside className={css.cabinet} id="cabinet" aria-labelledby="shelf-title">
    <div className={css.cabinetInner}>
      <div className={css.shelfIntro}>
        <p className={css.kicker}>Behind the scribes</p>
        <h2 id="shelf-title">What’s on the shelf?</h2>
        <p>These 96 miniatures follow the covers of the first 125 episodes. Occasionally a guest changed their mind between choosing a drink and recording the interview.</p>
        <p>Select a drink to find its episode.</p>
      </div>
      <div className={css.shelves}>
        <img src={image} width={1392} height={2360} loading="lazy" alt="Ten wooden shelves filled with miniature drinks, starting at the top left." />
        {drinks.map((item, i) => (
          <button type="button" key={item.name} aria-pressed={selected === i}
            tabIndex={selected === i ? 0 : -1}
            style={{left: locations[i].x / 1392 * 100 + "%", top: (locations[i].y + 4) / 2360 * 100 + "%"}}
            aria-label={item.name + ", episode " + item.episode} title={item.name + " · #" + item.episode}
            onClick={() => select(i)}
            onKeyDown={e => {
              if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
              e.preventDefault();
              const next = (i + (e.key === "ArrowRight" ? 1 : -1) + drinks.length) % drinks.length;
              select(next);
              e.currentTarget.parentElement?.querySelectorAll("button")[next].focus({preventScroll:true});
            }} />
        ))}
      </div>
      <div className={css.selection}>
        <select aria-label="Choose a drink by episode" value={selected} onChange={e => select(Number(e.target.value))}>
          {drinks.map((item, i) => <option key={item.name} value={i}>#{item.episode} · {item.name}</option>)}
        </select>
        <div className={css.cabinetDetail}>
          <div className={css.bottle} aria-hidden="true">
            <img src={image} alt="" width={1392} height={2360} loading="lazy"
              style={{left: (56 - x) / 112 * 100 + "%", top: (222 - y) / 222 * 100 + "%"}} />
          </div>
          <div>
            <div aria-live="polite" aria-atomic="true">
              <small>Shelf {shelf} &nbsp; / &nbsp; {selected + 1} of {drinks.length}</small>
              <h3>{drink.name}</h3>
              <a href={"https://www.youtube.com/watch?v=" + drink.videoId + (drink.at ? "&t=" + drink.at + "s" : "")} target="_blank" rel="noreferrer">
                Episode {drink.episode}{drink.at ? " · " + timeLabel(drink.at) : " · Cover only"} <Glyph name="out" />
              </a>
              <p className={css.drinkNote} data-drink-note="">{drink.note}</p>
            </div>
            <div className={css.arrows}>
              <button type="button" aria-label="Previous drink" onClick={() => step(-1)}><Glyph name="left" /></button>
              <button type="button" aria-label="Next drink" onClick={() => step(1)}><Glyph name="right" /></button>
            </div>
          </div>
        </div>
        <p className={css.small}>A timestamp takes you to the conversation. Some brands come from the artwork. The four wooden panels on the bottom two shelves are part of the cabinet.</p>
      </div>
    </div>
  </aside>;
}
