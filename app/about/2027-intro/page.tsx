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
        <p className={css.byline}>By <Link href="/about#david">David McDonald</Link><span>7 min read</span></p>
      </div>
      <Film />
    </header>

    <div className={css.paper}>
      <div className={css.lead}>
        <p>For years I’ve been asking people the question at the heart of Deep Drinks. <strong>What do you believe and why?</strong></p>
        <p>The second half of that question gives away something I believe. I think we ought to have good reasons for what we believe, and that our confidence should reflect the strength of the evidence.</p>
        <p>When I was practising street epistemology, I’d often follow up with another question. <em>What, if anything, would change your mind?</em> If someone gave me three reasons for believing something, I wanted to know whether losing one of those reasons would make a difference. Sometimes the most interesting part of the conversation was discovering which one mattered.</p>
        <p>I remember standing in Asakusa, Tokyo, watching people draw incense smoke towards their faces. I was a Christian at the time. I wondered what would happen if I could invent an instrument that showed, conclusively, that no spiritual cleansing was taking place. Would anyone stop? Would the ritual mean any less to them?</p>
        <p>Then I thought about the times I’d prayed for someone to be healed. <a href="https://www.youtube.com/watch?v=tFBly85d57g&amp;t=1100s">What would I accept as evidence that my prayers had made no difference?</a></p>
        <p>In Scotland, I heard <a href="https://www.youtube.com/watch?v=aRocseJCbhs&amp;t=1033s">stories about fairies</a> sitting on people’s chests at night. My first thought was, <em>That sounds like a demon.</em> It took me a moment to realise what I’d just done. I’d dismissed one supernatural explanation and immediately supplied another.</p>
        <p>Suppose the person ignored the presence and it went away. Would that tell me whether they’d encountered a fairy, a demon or something their own mind had produced? That’s where scepticism gets interesting for me. What could I test that would give me a different result depending on which explanation was true?</p>
        <p>I wanted to bring some of the strangeness of travelling through Europe, Japan and Thailand into the opening of Deep Drinks. The result is a collage of the different ways we make sense of the world, with a few details borrowed from our first 125 episodes.</p>
        <p>That includes the drinks. Almost everyone has one that means something to them, and I’ve been surprisingly bad at predicting what people will choose. Atheist Matt Dillahunty brought <a href="https://www.youtube.com/watch?v=A6jH_gV3rZo&amp;t=190s">iced tea</a>. When I sat down with Christian apologist Michael Jones, <a href="https://www.youtube.com/watch?v=QElTuAg90Ik&amp;t=121s">we both chose Lagavulin 16</a>. I suspect my surprise tells you more about me than it does about either of them.</p>
      </div>

      <Scene number={1} title="Who’s looking at whom?">
        <p>I wanted the first few seconds to feel genuinely strange. I love reading about ascetics and ancient mystery cults, and I liked the idea of opening on a musician whose face you can’t see, surrounded by eyes.</p>
        <p>From behind a microphone, it’s easy to spend an hour examining someone else’s worldview without questioning my own. I wanted a few of those eyes looking back at me.</p>
        <p>Across the courtyard, a man balances on a tower of books. Every book he adds to his reading list makes his position a little less stable.</p>
      </Scene>

      <Scene number={2} title="A drink at the edge of the world">
        <p>Gilgamesh has lost his friend Enkidu. Terrified of his own death, he sets out in search of immortality. On his journey he meets <a href="https://en.mouseia.org/texts/gilgamesh/tablet-14">Siduri, a tavern keeper by the sea</a>.</p>
        <p>It’s hard to imagine a more fitting scene for Deep Drinks. One of the oldest stories we have about our fear of death brings us to a tavern.</p>
        <p>Look past the table. A Mesopotamian ziggurat rises above the beach, two Egyptian gods walk along the shore and a winged scarab crosses the sky. I wanted to see how many different answers to Gilgamesh’s question I could fit into the same landscape.</p>
      </Scene>

      <Scene number={3} title="I saw a duck. You saw a rabbit.">
        <p>The prisoners in <a href="https://classics.mit.edu/Plato/republic.8.vii.html">Plato’s cave</a> have spent their lives watching shadows on a wall. The one I chose for them is the <a href="https://www.illusionsindex.org/i/duck-rabbit">duck–rabbit</a>, first published in the German humour magazine <em>Fliegende Blätter</em> in 1892.</p>
        <p>The beagle offers a third interpretation. <strong>“SQUIRREL!”</strong></p>
        <p>I doubt he’s particularly interested in settling a philosophical dispute. He wants to know if there’s something worth chasing.</p>
        <p>When I was vegan, I spent a lot of time thinking about animal sentience. I still find it strange how easily we put ourselves at the centre of a discussion about consciousness. Why should the three humans in the cave be the only ones whose experience interests us?</p>
        <p className={css.aside}>And yes, “dog” backwards is “god”.</p>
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
        <p>That’s why I wanted Hamilton in the middle of all these competing interpretations of reality. We can disagree about what it means to stand on the Moon. Whether the lunar module could get there safely was a question with an answer independent of anyone’s beliefs.</p>
      </Scene>

      <Scene number={6} title="A conversation before a battle">
        <p>We follow the rocket through the clouds to Krishna and Arjuna. In the <em>Bhagavad Gita</em>, <a href="https://ochs-ced.s3.amazonaws.com/bhagavad-gita.pdf#page=33">Arjuna looks across the battlefield</a> and recognises people he loves among those he’s expected to fight.</p>
        <p>His dilemma reminds me of a much smaller one I face when deciding whom to invite on Deep Drinks. When does asking someone to defend a harmful idea also help them spread it?</p>
        <p>I want to understand the strongest case someone can make for a belief I oppose. I also care about the people who live with its consequences. If I give a racist argument an hour of airtime, or invite someone to argue against the rights of LGBTQ people, I’m making a decision about whose voice gets heard and who bears the cost. I don’t think curiosity alone settles that question.</p>
        <p>The three fairies escaping with the drinks are a reference to a book I love, W. Y. Evans-Wentz’s <a href="https://www.gutenberg.org/cache/epub/34853/pg34853-images.html#Page_68"><em>The Fairy-Faith in Celtic Countries</em></a>. In it, an Irish sailor named Michael Reddy describes seeing figures dressed in red, laughing and shouting near Rosses Point. He was recalling an encounter some forty years earlier.</p>
        <p>Evans-Wentz could ask Reddy what he saw. I can’t ask the earliest followers of Jesus what they saw. When a Christian apologist asks me to take testimony about the resurrection seriously, I want to know which tests we would apply to both accounts. Would we still trust those tests if we disliked the result?</p>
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
        <p>Watch where the finch lands. Among the books, the microscope and the balloons carrying the faces of gods and religious figures, you’ll find GigaChad me relaxing in a cup of tea. I should probably disclose that the shoulders are artistic licence.</p>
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
          <p>The flute player draws on <a href="https://www.metmuseum.org/art/collection/search/45068">Harunobu’s print of a komusō</a>. A page in the courtyard uses a detail from the <a href="https://commons.wikimedia.org/wiki/File:Isaiah_Scroll_1.jpg">Great Isaiah Scroll</a>. The two walkers on Siduri’s shore are silhouettes adapted from the <a href="https://commons.wikimedia.org/wiki/File:BD_Hunefer.jpg">Papyrus of Hunefer</a>.</p>
          <p>The cave includes a cropped and tinted detail from <a href="https://commons.wikimedia.org/wiki/File:Burgess_Shale_Fossils.jpg">Burgess Shale Fossils</a> by Ryan Somma, used under <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. The drawing on the pillar in the next scene is the <a href="https://colosseo.it/en/opere/scratched-graffito-with-blasphemous-crucifix/">Alexamenos graffito</a>.</p>
          <p>The winged scarab evokes <a href="https://www.metmuseum.org/art/collection/search/549275">Khepri and the rising sun</a>. The boat takes its setting from <a href="https://www.biblegateway.com/passage/?search=Mark+4%3A1&amp;version=KJV">Mark 4:1</a>. The radio dishes refer to the <a href="https://legacy.nrao.edu/epo/aoc/contact/">Very Large Array in <em>Contact</em></a>.</p>
          <p>The book on the beach brings together <a href="https://www.cam.ac.uk/stories/darwins-tree-of-life">Darwin’s 1837 branching sketch</a> and finches from <a href="https://darwin-online.org.uk/converted/published/1845_Beagle_F14/1845_Beagle_F14.html">his 1845 account of the voyage</a>. The witch’s flight is an invention inspired by a story of travelling by sea in sieves in <a href="https://www.johngraycentre.org/wp-content/uploads/2021/11/Newes-From-Scotland.pdf#page=10"><em>Newes from Scotland</em></a>.</p>
        </details>
      </div>
    </footer>
  </article>;
}
