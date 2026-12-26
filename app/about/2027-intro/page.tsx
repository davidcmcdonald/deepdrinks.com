import Link from "next/link";
import type { ReactNode } from "react";
import JsonLd from "@/components/JsonLd";
import { absoluteUrl, pageMetadata, pageSchema } from "@/lib/metadata";
import Cabinet from "./Cabinet";
import { Film, ViewFrame } from "./Film";
import { framePath, scenes, videoId } from "./scenes";
import css from "./intro.module.css";

export const metadata = pageMetadata("/about/2027-intro");

function Scene({ number, title, children }: { number: number; title: string; children: ReactNode }) {
  const index = number - 1;
  const scene = scenes[index];
  const id = "scene-" + number;
  return <section id={id} aria-labelledby={id + "-title"} className={css.scene} data-scene={number}>
    <div className={css.art} role="img" aria-label={scene.detail}>
      {scene.art.map(name => <img key={name} data-piece={name} src={"/images/intro/" + name + ".webp"} alt="" loading="lazy" />)}
    </div>
    <div className={css.story}>
      <p className={css.label}><span>{scene.time}</span> {scene.name}</p>
      <h2 id={id + "-title"}>{title}</h2>
      {children}
      <ViewFrame index={index} />
    </div>
  </section>;
}

export default function IntroPage() {
  return <article className={css.essay}>
    <JsonLd json={{
      ...pageSchema("/about/2027-intro", "Article"),
      headline: "Inside the Deep Drinks intro",
      author: { "@type": "Person", name: "David McDonald", url: absoluteUrl("/about#david") },
      image: absoluteUrl(framePath(0)),
      video: {
        "@type": "VideoObject", name: "What Do You Believe and Why? | The New Deep Drinks Intro (2027)",
        duration: "PT21S", thumbnailUrl: absoluteUrl(framePath(0)),
        embedUrl: "https://www.youtube-nocookie.com/embed/" + videoId,
      },
    }}/>
    <header className={"shell " + css.hero}>
      <div className={css.heading}>
        <Link href="/about#show" className={css.kicker}>About the show</Link>
        <h1>Inside the <br/>intro<span>.</span></h1>
        <p className={css.deck}>How did a can of Dr Pepper end up in the <em>Epic of Gilgamesh</em>? And who let a beagle into Plato’s cave?</p>
        <p className={css.byline}>By <Link href="/about#david">David McDonald</Link><span>5 min read</span></p>
      </div>
      <Film />
    </header>

    <div className={css.paper}>
      <div className={css.lead}>
        <p>When I sat down with <a href="https://www.youtube.com/watch?v=0K5Je5SfkU4">Michael Jones for episode 121</a>, we put our whisky glasses along a line to show each other where we stood on a question.</p>
        <p>I like that you can do that with a glass. You can put it right down one end, take a sip, think about what the other bloke just said and move it an inch.</p>
        <p>At the heart of Deep Drinks is a question I’ve been asking people for years. <strong>What do you believe and why?</strong></p>
        <p>Then there’s the other question. What are you drinking?</p>
        <p>I reckon almost everyone has a drink that means something to them. There’s a world of difference between “English Breakfast, milk, two sugars” and “That’s how Dad used to make it.” Sometimes you’re halfway through a story about someone you love before we’ve even got to God.</p>
        <p>I wanted the intro to feel like one of those conversations. It’s a mash of ideas from the first 125 episodes, with a fair bit of artistic licence and about 21 seconds to get through it all.</p>
      </div>

      <Scene number={1} title="Who’s looking at whom?">
        <p>The first person you see has a basket over his head. He’s a Japanese <em>komusō</em>, playing a bamboo flute. Everyone else seems to have brought enough eyes to make up for him.</p>
        <p>It’s very easy, particularly with a microphone in front of you, to sit there examining someone else’s worldview. I wanted a few of those eyes looking back at me.</p>
        <p>And the bloke perched on all those books? I quite like that the more you add to his reading list, the harder it is for him to keep his balance.</p>
      </Scene>

      <Scene number={2} title="A drink at the edge of the world">
        <p>Gilgamesh has lost his friend Enkidu. Terrified of his own death, he goes looking for a way to live forever. Somewhere along the way he meets <a href="https://en.mouseia.org/texts/gilgamesh/tablet-14">Siduri, a tavern keeper by the sea</a>.</p>
        <p>Of all the people he could have met on that journey, I’m glad one of them ran a bar. Ask someone about the afterlife and you might get a very considered theological answer. Ask them who they’d like to see again and you can end up having quite a different conversation.</p>
        <p>The can behind the dates is a little nod to the cover of <a href="https://www.youtube.com/watch?v=VchYETH80vw">episode one</a>. I’ll take responsibility for that particular anachronism.</p>
      </Scene>

      <Scene number={3} title="I saw a duck. You saw a rabbit.">
        <p>In <a href="https://classics.mit.edu/Plato/republic.8.vii.html">Plato’s cave</a>, the prisoners have spent their lives watching shadows on a wall. I gave them a particularly unhelpful shadow.</p>
        <p>Look at the two shapes on the left. They’re a duck’s bill. Give it a second and they’re a rabbit’s ears. What I find fascinating is that I can tell you exactly how to see the rabbit and still be stuck looking at the duck myself.</p>
        <p>The dog, having considered both positions, has gone with <strong>“SQUIRREL!”</strong></p>
      </Scene>

      <Scene number={4} title="And the Lord said…">
        <p>By the time we get to the next room, somebody’s put it in writing.</p>
        <blockquote>“Verily, this is assuredly a bunny. Whosoever saith it is a duck is a liar, and the truth is not in him.”</blockquote>
        <p>That’s my contribution to the biblical canon. I’m still waiting to hear back.</p>
        <p>What happened to the perfectly reasonable person who saw a duck? In the space of a sentence we’ve gone from disagreeing with them to questioning their integrity.</p>
        <p>Conversations with <a href="https://www.youtube.com/watch?v=rUASItKk8N8">Robyn Faith Walsh</a> and <a href="https://www.youtube.com/watch?v=obsoP4oSPWw">Matt Monger</a> have given me a lot to think about here. Who wrote the words, who passed them on, and whose voice am I hearing when I read them in English?</p>
      </Scene>

      <Cabinet />

      <Scene number={5} title="Another stack of paper">
        <p>Keep an eye on the page as we leave the scribes. We come out beside <a href="https://science.nasa.gov/people/margaret-hamilton/">Margaret Hamilton</a> and the printout of the Apollo flight software her team worked on.</p>
        <p>I love that photograph. Say “we went to the Moon” and I picture a rocket. Show me a woman standing next to a stack of code as tall as she is and I start wondering how many people I’ve just left out of the word “we”.</p>
        <p>If you can see someone laughing in the Moon, that’s me. We can probably rule out equipment failure.</p>
      </Scene>

      <Scene number={6} title="A conversation before a battle">
        <p>We follow the rocket through the clouds and come out alongside Krishna and Arjuna. In the <em>Bhagavad Gita</em>, Arjuna looks across the battlefield and recognises people he loves. Suddenly the question of what he ought to do has faces attached to it.</p>
        <p>That’s often where an interview gets interesting for me. Would I give the same answer if I knew the person who had to live with it?</p>
        <p>One of my earliest guests was <a href="https://www.youtube.com/watch?v=jMBiocW8znY">a Hare Krishna named Arjuna</a>. The three little fairies making off with the drinks are entirely my doing.</p>
      </Scene>

      <Scene number={7} title="The bird that won’t stay on the page">
        <p>When I was a Christian, I started looking into creation and evolution expecting the evidence to back up what I already believed. That little side project ended up changing <Link href="/about#david">the course of my life</Link>.</p>
        <p>So the finch gets to leave the book. If you’ve ever had a question follow you around long after you’ve closed the thing you were reading, you’ll know why that bit’s in there.</p>
        <p>Across the water, a woman sails through the sky in a sieve. That’s a nod to the <a href="https://www.gla.ac.uk/myglasgow/library/files/special/exhibns/month/aug2000.html">North Berwick witch trials</a>. A storm at sea became an accusation against real people. There can be a hell of a lot riding on how we explain something.</p>
        <p>As for the tortoise, I’d quite like my bottle back.</p>
      </Scene>

      <Scene number={8} title="Somewhere in there, a cup of tea">
        <p>Watch where the finch lands. There’s a microscope, a pile of books, a parade of gods and religious figures floating past on balloons, and me having a lovely time in a cup of tea.</p>
        <p>I wanted to leave myself in the picture. I’ve got a history, a set of convictions and plenty of blind spots. Anyone coming on the show is quite entitled to turn the question around.</p>
        <p>Which brings me back to those two glasses.</p>
      </Scene>
    </div>

    <footer className={css.outro}>
      <div className={css.closing}>
        <h2>What would it take to move <em>my</em> glass?</h2>
        <p>If I reckon you ought to shift yours an inch when I make a decent point, I owe you the same courtesy.</p>
        <p>While you’re thinking about that, if you were coming on Deep Drinks, what would you bring to drink? I’d love to know the story behind it.</p>
        <p>Cheers,<br/><strong>David</strong></p>
        <div className={css.links}>
          <Link href="/contact">Tell me your story</Link>
          <Link href="/episodes">Explore the episodes</Link>
          <a href="#film">Watch again ↑</a>
        </div>
        <details className={css.credits}>
          <summary>Artwork, sources and credits</summary>
          <p>The cutouts come from the Deep Drinks animation, which combines illustration, generated artwork, historical plates, photography and video. People, places and objects from different centuries share the frame.</p>
          <p>The flute player draws on <a href="https://www.metmuseum.org/art/collection/search/45068">Harunobu’s print of a komusō</a>. A page in the courtyard uses a detail from the <a href="https://commons.wikimedia.org/wiki/File:Isaiah_Scroll_1.jpg">Great Isaiah Scroll</a>. The two walkers on Siduri’s shore are silhouettes adapted from the <a href="https://commons.wikimedia.org/wiki/File:BD_Hunefer.jpg">Papyrus of Hunefer</a>.</p>
          <p>The cave includes a cropped and tinted detail from <a href="https://commons.wikimedia.org/wiki/File:Burgess_Shale_Fossils.jpg">Burgess Shale Fossils</a> by Ryan Somma, used under <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. The drawing on the pillar in the next scene is the <a href="https://colosseo.it/en/opere/scratched-graffito-with-blasphemous-crucifix/">Alexamenos graffito</a>.</p>
          <p>Read about <a href="https://ochs-ced.s3.amazonaws.com/bhagavad-gita.pdf#page=33">Arjuna’s dilemma</a>. The book on the beach brings together <a href="https://www.cam.ac.uk/stories/darwins-tree-of-life">Darwin’s 1837 branching sketch</a> and finches from <a href="https://darwin-online.org.uk/converted/published/1845_Beagle_F14/1845_Beagle_F14.html">his 1845 account of the voyage</a>. The witch’s flight is an invention inspired by a story of travelling by sea in sieves in <a href="https://www.johngraycentre.org/wp-content/uploads/2021/11/Newes-From-Scotland.pdf#page=10"><em>Newes from Scotland</em></a>.</p>
        </details>
      </div>
    </footer>
  </article>;
}
