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
        <p>When I sat down with <a href="https://www.youtube.com/watch?v=0K5Je5SfkU4">Michael Jones for episode 121</a>, we each placed a whisky glass on a line to show where we stood on a question.</p>
        <p>Every time I took a sip, I had to decide where to set the glass down again. Had anything Michael said moved me, even an inch?</p>
        <p>For years I’ve been asking people the question at the heart of Deep Drinks. <strong>What do you believe and why?</strong></p>
        <p>Sometimes the best way into that conversation is to ask, “What are you drinking?”</p>
        <p>Almost everyone has a drink that means something to them. “English breakfast tea with milk and two sugars” tells me how you like your tea. “That’s how my father used to make it” gives me a reason to ask about him. We could spend an hour talking about someone you love before either of us mentions God.</p>
        <p>I wanted the intro to feel like one of those conversations. It’s a 21-second collage of people, stories and ideas from the first 125 episodes.</p>
      </div>

      <Scene number={1} title="Who’s looking at whom?">
        <p>The first person you see is a Japanese <em>komusō</em> playing a bamboo flute. A woven basket hat conceals his face. Beside him, two rings of eyes slowly rotate.</p>
        <p>From behind a microphone, it’s easy to spend an hour examining someone else’s worldview without ever questioning my own. I wanted a few of those eyes looking back at me.</p>
        <p>Across the courtyard, a man balances on a tower of books. Every book he adds to his reading list makes his position a little less stable.</p>
      </Scene>

      <Scene number={2} title="A drink at the edge of the world">
        <p>Gilgamesh has lost his friend Enkidu. Terrified of his own death, he sets out in search of immortality. On his journey he meets <a href="https://en.mouseia.org/texts/gilgamesh/tablet-14">Siduri, a tavern keeper by the sea</a>.</p>
        <p>I keep thinking about the two questions I could ask a grieving man at that table. “Do you believe in an afterlife?” might lead to a discussion about theology. “Who would you most like to see again?” might lead to a story about Enkidu.</p>
        <p>I borrowed the can of Dr Pepper behind the dates from the cover of <a href="https://www.youtube.com/watch?v=VchYETH80vw">episode one</a>. I’ll take responsibility for that particular anachronism.</p>
      </Scene>

      <Scene number={3} title="I saw a duck. You saw a rabbit.">
        <p>In <a href="https://classics.mit.edu/Plato/republic.8.vii.html">Plato’s cave</a>, the prisoners have spent their lives watching shadows on a wall. I gave them a particularly unhelpful shadow.</p>
        <p>Look at the two shapes on the left. One moment they form a duck’s bill, the next a rabbit’s ears. I can explain exactly how to see the rabbit while all I can see is the duck.</p>
        <p>The beagle offers a third interpretation. <strong>“SQUIRREL!”</strong></p>
      </Scene>

      <Scene number={4} title="And the Lord said…">
        <p>In the next room, a scribe has committed one interpretation to writing.</p>
        <blockquote>“Verily, this is assuredly a bunny. Whosoever saith it is a duck is a liar, and the truth is not in him.”</blockquote>
        <p>That’s my contribution to the biblical canon. I’m still awaiting a response.</p>
        <p>What happened to the person who saw a duck? In a single sentence, a disagreement about what we see has become an accusation of dishonesty.</p>
        <p>I often think of my conversations with <a href="https://www.youtube.com/watch?v=rUASItKk8N8">Robyn Faith Walsh</a> and <a href="https://www.youtube.com/watch?v=obsoP4oSPWw">Matt Monger</a> when I read an ancient text. Who wrote these words? Who passed them on? Whose voice am I hearing when I read them in English?</p>
      </Scene>

      <Cabinet />

      <Scene number={5} title="Another stack of paper">
        <p>A page carries us from the scribes to <a href="https://science.nasa.gov/people/margaret-hamilton/">Margaret Hamilton</a> and a printout of the Apollo flight software her team helped develop.</p>
        <p>I love that photograph. When I hear “we went to the Moon”, I picture a rocket. When I see Hamilton beside a stack of code as tall as she is, I wonder how many people I’ve left out of the word “we”.</p>
        <p>If you look closely at the Moon, you might see me laughing.</p>
      </Scene>

      <Scene number={6} title="A conversation before a battle">
        <p>We follow the rocket through the clouds to Krishna and Arjuna. In the <em>Bhagavad Gita</em>, Arjuna looks across the battlefield and recognises people he loves among those he’s expected to fight.</p>
        <p>His dilemma raises a question I often ask myself during interviews. Would I give the same answer if I knew the person who had to live with it?</p>
        <p>One of my earliest guests was <a href="https://www.youtube.com/watch?v=jMBiocW8znY">a Hare Krishna named Arjuna</a>. The three fairies carrying away the drinks were my own addition to the story.</p>
      </Scene>

      <Scene number={7} title="The bird that won’t stay on the page">
        <p>When I was a Christian, I began researching creation and evolution expecting the evidence to confirm what I already believed. That research changed <Link href="/about#david">the course of my life</Link>.</p>
        <p>I wanted the finch to fly off the page because some questions follow us long after we close the book.</p>
        <p>Across the water, a woman sails through the sky in a sieve. The image draws on accounts of the <a href="https://www.gla.ac.uk/myglasgow/library/files/special/exhibns/month/aug2000.html">North Berwick witch trials</a>. What stays with me is how a question about the cause of a storm at sea became a question of whom to punish for it.</p>
        <p>I’m still waiting for the tortoise to return my bottle.</p>
      </Scene>

      <Scene number={8} title="A cup of tea">
        <p>Watch where the finch lands. Among the books, the microscope and the balloons carrying the faces of gods and religious figures, you’ll find me relaxing in a cup of tea.</p>
        <p>I wanted to leave myself in the picture. I bring my own history, convictions and blind spots to every interview. My guests have every right to ask me what I believe and why.</p>
        <p>That brings me back to those two glasses.</p>
      </Scene>
    </div>

    <footer className={css.outro}>
      <div className={css.closing}>
        <h2>What would it take to move <em>my</em> glass?</h2>
        <p>I can hardly ask you to reconsider a belief you’ve held for years unless I’m prepared to do the same.</p>
        <p>And if you joined me on Deep Drinks, what would you bring to drink? I’d love to hear the story behind your choice.</p>
        <p><strong>David</strong></p>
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
