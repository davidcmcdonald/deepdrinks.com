"use client";

import { useState } from "react";
import Glyph from "@/components/Glyph";
import drinks from "./drinks.json";
import css from "./intro.module.css";

// Centre lines and shelf heights in the original 1392 × 2360 artwork.
const perShelf = 12;
const width = 1392, height = 2360, cropWidth = 108, cropHeight = 222;
const pitch = 1304 / perShelf;
const slot = (i: number) => ({
  x: 44 + (i % perShelf + 0.5) * pitch,
  y: 230 + Math.floor(i / perShelf) * 225,
  shelf: Math.floor(i / perShelf) + 1,
});
const locations = drinks.map((_, i) => slot(i));
const image = "/images/intro/cabinet.webp";

// Keep the original frame and rails. Repack the illustrated shelves around
// the two omitted cans, filling the final spaces from the empty ninth shelf.
const slots = Array.from({length: 8 * perShelf + 2}, (_, i) => i).filter(i => i !== 0 && i !== 54);
const strips: {from: number; to: number; count: number}[] = [];
slots.forEach((from, to) => {
  const last = strips[strips.length - 1];
  if (last && from % perShelf && to % perShelf && from === last.from + last.count) last.count++;
  else strips.push({from, to, count: 1});
});

function ShelfArt() {
  // Allow for a garnish or handle overhanging the first slot on three shelves.
  const overhang = (i: number) => i === 13 || i === 37 || i === 49 ? 7 : 0;
  return <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Drinks arranged in episode order across eight shelves.">
    <defs><image id="cabinet-plate" href={image} width={width} height={height} /></defs>
    <g id="article-shelves">
      <use href="#cabinet-plate" />
      {strips.map(({from, to, count}) => {
        const rowWidth = count * pitch;
        const srcX = slot(from).x - pitch / 2 + overhang(from);
        const srcWidth = rowWidth + overhang(from + count) - overhang(from);
        const view = [srcX, slot(from).y - 202, srcWidth, 202].join(" ");
        return <svg key={to} x={slot(to).x - pitch / 2} y={slot(to).y - 202} width={rowWidth} height={202}
          viewBox={view} overflow="hidden" preserveAspectRatio="none">
          <use href="#cabinet-plate" />
        </svg>;
      })}
    </g>
  </svg>;
}

export default function Cabinet() {
  const [selected, select] = useState(0);
  const { x, y } = slot(slots[selected]);
  function step(delta: number) {
    select(i => (i + delta + drinks.length) % drinks.length);
  }

  return <aside className={css.cabinet} id="cabinet" aria-labelledby="shelf-title">
    <div className={css.cabinetInner}>
      <div className={css.shelfIntro}>
        <p className={css.kicker}>Behind the scribes</p>
        <h2 id="shelf-title">What’s on the shelf?</h2>
        <p>Almost everyone has a drink that means something to them. I’ve learned to stop guessing what it’ll be. Atheist Matt Dillahunty chose <a href="https://www.youtube.com/watch?v=A6jH_gV3rZo&amp;t=190s">iced tea</a>.</p>
        <p>These {drinks.length} drinks from our first 125 episode covers run in episode order, starting at the top left.</p>
      </div>
      <div className={css.shelves}>
        <ShelfArt />
        {drinks.map((item, i) => (
          <button type="button" key={item.name} aria-pressed={selected === i}
            data-x={slot(slots[i]).x} data-y={slot(slots[i]).y}
            tabIndex={selected === i ? 0 : -1}
            style={{left: locations[i].x / width * 100 + "%", top: (locations[i].y + 4) / height * 100 + "%"}}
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
              style={{left: (cropWidth / 2 - x) / cropWidth * 100 + "%", top: (cropHeight - y) / cropHeight * 100 + "%"}} />
          </div>
          <div>
            {/* Overlap the entries so the tallest one reserves space at any font size. */}
            <div className={css.drinkSet} aria-live="polite" aria-atomic="true">
              {drinks.map((item, i) => (
                <div key={item.name} data-entry={i} aria-hidden={selected !== i}>
                  <small>Shelf {locations[i].shelf} &nbsp; / &nbsp; {i + 1} of {drinks.length}</small>
                  <h3>{item.name}</h3>
                  <a href={"https://www.youtube.com/watch?v=" + item.videoId + (item.at ? "&t=" + item.at + "s" : "")} target="_blank" rel="noreferrer">
                    Episode {item.episode} <Glyph name="out" />
                  </a>
                  {item.at && item.note && <p className={css.drinkNote}>{item.note}</p>}
                </div>
              ))}
            </div>
            <div className={css.arrows}>
              <button type="button" aria-label="Previous drink" onClick={() => step(-1)}><Glyph name="left" /></button>
              <button type="button" aria-label="Next drink" onClick={() => step(1)}><Glyph name="right" /></button>
            </div>
          </div>
        </div>
        <p className={css.small}>Choose a drink, then follow its episode link to hear the conversation.</p>
      </div>
    </div>
  </aside>;
}
