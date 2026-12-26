export const videoId = "-R-GxUhKX-E";

export const scenes = [
  {
    time: "0:00", name: "The courtyard",
    art: ["eyes", "books", "ascetic", "player"],
    detail: "A bamboo flute player in a woven basket hat beside a ring of eyes framing a man perched on eleven books.",
    frame: "A musician faces two rings of eyes. Opposite him, a man balances on a tower of books beside an endless colonnade.",
  },
  {
    time: "0:02", name: "Siduri’s tavern",
    art: ["siduri", "pepper", "dates"],
    detail: "A red can peeks out from behind the dates on Siduri’s table.",
    frame: "Gilgamesh and Siduri face each other across an open jar, with a boat on the sea behind them.",
  },
  {
    time: "0:05", name: "The cave",
    art: ["duck", "dog", "bark"],
    detail: "An ambiguous duck or rabbit silhouette. A beagle barks, “Squirrel!”",
    frame: "Three philosophers look up at a duck-rabbit shadow on the cave wall. A beagle suggests a squirrel.",
  },
  {
    time: "0:06", name: "The copyists",
    art: ["copy", "scribe"],
    detail: "A scribe and his scroll declaring the animal to be a bunny.",
    frame: "At a writing desk by the harbour, a scribe copies the bunny verdict. A serpent flies behind the pillars and the top eight shelves hold 96 drinks. Two shelves remain empty.",
  },
  {
    time: "0:08", name: "Apollo",
    art: ["rocket", "apollo"],
    detail: "Margaret Hamilton beside a stack of code listings as tall as she is, with a Saturn V rocket.",
    frame: "Margaret Hamilton stands by the Apollo listings. A Saturn V sits on the pad and David’s face is just visible in the Moon.",
  },
  {
    time: "0:11", name: "The chariot",
    art: ["chariot", "fairy"],
    detail: "Krishna holds the reins, Arjuna carries a bow and a fairy runs with a bottle of whisky.",
    frame: "Krishna and Arjuna ride past elephants, a torii and Zeus. Three tiny figures run the other way carrying drinks.",
  },
  {
    time: "0:12", name: "The islands",
    art: ["book", "finch"],
    detail: "An open notebook of beak studies and a small finch from the third position on the page.",
    frame: "Darwin walks along the shore below a witch crossing the sun. Barrels float near a ship. A tortoise drinks beside a notebook of finches.",
  },
  {
    time: "0:16", name: "The title",
    art: ["anubis", "buddha", "tea"],
    detail: "Balloons bearing Anubis and the Buddha float over David relaxing in a teacup.",
    frame: "The Deep Drinks title between a bust and a deity, with balloons, a finch, books, a microscope and a man bathing in a teacup.",
  },
];

export function framePath(index: number) {
  return "/images/intro/scene-" + (index + 1) + ".webp";
}
