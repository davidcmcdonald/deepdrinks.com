import Link from "next/link";
import type { ReactNode } from "react";
import JsonLd from "@/components/JsonLd";
import { absoluteUrl, pageMetadata, pageSchema } from "@/lib/metadata";
import Cabinet from "./Cabinet";
import CloseUps from "./CloseUps";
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
    <CloseUps index={index} />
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
        <p className={css.deck}>The opening lasts 21 seconds. Some of these questions have been with me for most of my life.</p>
        <p className={css.byline}>By <Link href="/about#david">David McDonald</Link><span>6 min read</span></p>
      </div>
      <Film />
    </header>

    <div className={css.paper}>
      <div className={css.lead}>
        <p>For years I’ve been asking people the question at the heart of Deep Drinks. <strong>What do you believe and why?</strong></p>
        <p>I think our confidence in an idea should reflect the evidence or reason for it.</p>
        <p>In almost every interview, I ask my guests, <em>“What, if anything, would change your mind?”</em> That question sparked my lifelong hobby of exploring other people’s worldviews. It’s also challenged me to revise my own.</p>
        <p>Very early in that quest, I visited Asakusa in Tokyo, where the Buddhist temple <a href="https://en.wikipedia.org/wiki/Sens%C5%8D-ji">Sensō-ji</a> stands beside <a href="https://en.wikipedia.org/wiki/Asakusa_Shrine">Asakusa Shrine</a>. As I watched people draw incense smoke towards their faces, I imagined asking the Buddhist and Shinto worshippers around me, <em>“What would convince you that this ritual had no spiritual effect?”</em></p>
        <p>I was a Christian then, and I realised I had to ask myself the same question. <a href="https://www.youtube.com/watch?v=tFBly85d57g&amp;t=1100s">What would convince me that my prayers for healing made no difference?</a></p>
        <p>I wanted these 21 seconds to reflect the many ways we see the world. Which ideas endure out of tradition? Which do we keep because they work? And which are true, or as close to the truth as we can get?</p>
      </div>

      <Scene number={1} title="Who’s looking at whom?">
        <p>I wanted the first few seconds to feel genuinely strange. A Japanese monk plays a bamboo flute, his face hidden beneath a woven basket hat. Across the courtyard, an ascetic sits cross-legged on a swaying tower of books.</p>
        <p>Loose pages drift past two golden rings covered in eyes. As the rings turn, we travel through them and down a corridor of arches towards a distant door.</p>
      </Scene>

      <Scene number={2} title="A drink at the edge of the world">
        <p>Gilgamesh has lost his friend Enkidu. Terrified of his own death, he sets out in search of immortality. On his journey he meets <a href="https://en.wikipedia.org/wiki/Siduri">Siduri, a tavern keeper by the sea</a>.</p>
        <p>It’s hard to imagine a more fitting scene for Deep Drinks. One of the oldest stories we have about our fear of death brings us to a tavern.</p>
        <p>Look past the table. A Mesopotamian ziggurat rises above the beach, two Egyptian gods walk along the shore and a winged scarab crosses the sky. I wanted to see how many different answers to Gilgamesh’s question I could fit into the same landscape.</p>
      </Scene>

      <Scene number={3} title="I saw a duck. You saw a rabbit.">
        <p>The prisoners in <a href="https://en.wikipedia.org/wiki/Allegory_of_the_cave">Plato’s cave</a> have spent their lives watching shadows on a wall. The one I chose for them is the <a href="https://en.wikipedia.org/wiki/Rabbit%E2%80%93duck_illusion">duck–rabbit</a>, first published in the German humour magazine <em>Fliegende Blätter</em> in 1892.</p>
        <p>The beagle offers a third interpretation. <strong>“SQUIRREL!”</strong></p>
        <p>I doubt he’s particularly interested in settling a philosophical dispute. He wants to know if there’s something worth chasing.</p>
        <p>I’ve spent a lot of time thinking about consciousness in species other than our own.</p>
        <p>Why should the three humans in the cave be the only ones whose experience interests us?</p>
        <p className={css.aside}>Also, “dog” backwards is “God”.</p>
      </Scene>

      <Scene number={4} title="And the Lord said…">
        <p>In the next room, a scribe has settled the matter.</p>
        <blockquote>“Verily, this is assuredly a bunny. Whosoever saith it is a duck is a liar, and the truth is not in him.”</blockquote>
        <p>I was going for “1 John vibes”. The scribe borrows his closing words from <a href="https://www.biblegateway.com/passage/?search=1+John+2%3A4&amp;version=KJV">1 John 2:4</a> in the King James Version.</p>
        <p>What happened to the person who saw a duck? In a single sentence, a disagreement about what we see has become an accusation of dishonesty.</p>
        <p>I understand the practical appeal of a shared interpretation. It gives a religious community something to teach its children and a basis for deciding how to live together. But where does that leave the person who reads the same text, takes it just as seriously and still sees a duck?</p>
        <p>Through the arches, Jesus is teaching his disciples from a boat. I’ve put the Sea of Galilee beside the harbour of Alexandria and sent the Rainbow Serpent across the sky. On the desk is my favourite whisky, Lagavulin 16.</p>
      </Scene>

      <Cabinet />

      <Scene number={5} title="Another stack of paper">
        <p>Follow the paper past the last column. On the other side, Margaret Hamilton stands beside a stack of computer code as tall as she is.</p>
        <p>I love <a href="https://science.nasa.gov/people/margaret-hamilton/">this 1969 photograph of Margaret Hamilton</a>. Those pages are printouts of the onboard flight software for Apollo’s command and lunar modules. Hamilton led the team at MIT that developed that software.</p>
        <p>During Apollo 11’s descent, the guidance computer became overloaded. The software <a href="https://news.mit.edu/2019/behind-scenes-apollo-mission-0718">gave priority to the tasks essential to landing</a>, allowing the descent to continue.</p>
        <p>I wanted to celebrate Hamilton, one of the many extraordinary women in science. I also love what that stack of paper represents. Could the computer still guide the lunar module when it was overloaded? That was an objective question with an answer her team could test. On 20 July 1969, <a href="https://en.wikipedia.org/wiki/Apollo_11"><em>Eagle</em> landed on the Moon</a>.</p>
      </Scene>

      <Scene number={6} title="A conversation before a battle">
        <p>We follow the rocket through the clouds to Krishna and Arjuna. In the <em>Bhagavad Gita</em>, <a href="https://en.wikipedia.org/wiki/Bhagavad_Gita">Arjuna looks across the battlefield</a> and recognises people he loves among those he’s expected to fight.</p>
        <p>Arjuna’s dilemma is a moral one. On Deep Drinks, I often struggle with a question of my own. How do I give a wide range of views a fair hearing while staying true to my commitments as a feminist, an anti-racist and an ally to the LGBTQ community?</p>
        <p>The three fairies making off with our drinks take me back to <a href="https://www.youtube.com/watch?v=aRocseJCbhs&amp;t=1033s">stories I heard in Scotland</a> and a book I love, W. Y. Evans-Wentz’s <a href="https://www.gutenberg.org/cache/epub/34853/pg34853-images.html#Page_17"><em>The Fairy-Faith in Celtic Countries</em></a>. Published in 1911, it devotes more than 200 pages to a chapter called “The Taking of Evidence”. Evans-Wentz spoke directly to people who said they’d seen fairies.</p>
        <p>When I hear that we should trust the disciples’ testimony about the resurrection of Jesus or accounts of <a href="https://en.wikipedia.org/wiki/Isra_and_Mi%27raj">Muhammad’s ascent through the heavens</a>, I wonder why we don’t give the same weight to people who say they’ve seen fairies. Evans-Wentz could ask his witnesses the very questions I’d love to put to the disciples or to Muhammad.</p>
      </Scene>

      <Scene number={7} title="The bird that won’t stay on the page">
        <p>When I was a Christian, I began researching creation and evolution expecting the evidence to confirm what I already believed. That research changed <Link href="/about#david">the course of my life</Link>.</p>
        <p>I wanted the finch to fly off the page because some questions follow us long after we close the book.</p>
        <p>Across the water, a woman flies through a storm in a sieve. Below her, demons peer out of beer barrels. Those images come from two sets of witch trials connected to the voyages of James VI of Scotland and Anne of Denmark.</p>
        <p>In 1590, a <a href="https://www.livhelenewillumsen.no/res/Witchcraft%20Against.pdf#page=18">Copenhagen interrogation</a> produced a story about a demon sent to the fleet in an empty beer barrel. A <a href="https://www.johngraycentre.org/wp-content/uploads/2021/11/Newes-From-Scotland.pdf#page=10">Scottish pamphlet</a> described people sailing to North Berwick in sieves. The decision to make the sieve fly was mine.</p>
        <p>What unsettles me is that <a href="https://origins.osu.edu/read/agnes-sampson-witchcraft-edinburgh">James himself was involved in the interrogation of Agnes Sampson</a>, who was tortured and accused of raising storms by witchcraft. He was the same King James who later commissioned the English translation of the Bible that bears his name.</p>
        <p>I’m still waiting for the tortoise to return my bottle.</p>
      </Scene>

      <Scene number={8} title="A cup of tea">
        <p>Watch where the finch lands. Among the books, the microscope and the balloons carrying the faces of gods and religious figures, you’ll find GigaChad me relaxing in a cup of tea.</p>
        <p>I wanted to leave myself in the picture. I bring my own history, convictions and blind spots to every interview. My guests have every right to ask me what I believe and why.</p>
      </Scene>
    </div>

    <footer className={css.outro}>
      <div className={css.closing}>
        <div className={css.links}>
          <Link href="/episodes">Explore the episodes</Link>
          <a href="#film">Watch again ↑</a>
        </div>
        <details className={css.credits}>
          <summary>Artwork, sources and credits</summary>
          <p>The cutouts come from the Deep Drinks animation, which combines illustration, generated artwork, historical plates, photography and video. People, places and objects from different centuries share the frame.</p>
          <p>The flute player draws on <a href="https://en.wikipedia.org/wiki/Komus%C5%8D">a Japanese komusō</a> in a print by Suzuki Harunobu. A page in the courtyard uses a detail from the <a href="https://commons.wikimedia.org/wiki/File:Isaiah_Scroll_1.jpg">Great Isaiah Scroll</a>. The two walkers on Siduri’s shore are silhouettes adapted from the <a href="https://commons.wikimedia.org/wiki/File:BD_Hunefer.jpg">Papyrus of Hunefer</a>.</p>
          <p>The cave includes a cropped and tinted detail from <a href="https://commons.wikimedia.org/wiki/File:Burgess_Shale_Fossils.jpg">Burgess Shale Fossils</a> by Ryan Somma, used under <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. The drawing on the pillar in the next scene is the <a href="https://en.wikipedia.org/wiki/Alexamenos_graffito">Alexamenos graffito</a>.</p>
          <p>The winged scarab evokes <a href="https://en.wikipedia.org/wiki/Khepri">Khepri and the rising sun</a>. The boat takes its setting from <a href="https://www.biblegateway.com/passage/?search=Mark+4%3A1&amp;version=KJV">Mark 4:1</a>. The radio dishes refer to the <a href="https://en.wikipedia.org/wiki/Very_Large_Array">Very Large Array in <em>Contact</em></a>.</p>
          <p>The book on the beach brings together <a href="https://www.cam.ac.uk/stories/darwins-tree-of-life">Darwin’s 1837 branching sketch</a> and finches from <a href="https://darwin-online.org.uk/converted/published/1845_Beagle_F14/1845_Beagle_F14.html">his 1845 account of the voyage</a>. The witch’s flight is an invention inspired by a story of travelling by sea in sieves in <a href="https://www.johngraycentre.org/wp-content/uploads/2021/11/Newes-From-Scotland.pdf#page=10"><em>Newes from Scotland</em></a>.</p>
        </details>
      </div>
    </footer>
  </article>;
}
