// Centre and diameter in the 1920 × 1080 frames, except for the full notebook cutout.
export type Detail = {
  name: string;
  text: string;
  crop: [number, number, number];
  source?: string;
  book?: boolean;
  cutout?: "dharma" | "spectacles";
};

export const details: Detail[][] = [
  [
    { name: "The komusō", text: "Under the woven hat, a Japanese mendicant monk plays a shakuhachi, a bamboo flute.", crop: [183, 297, 360], source: "https://en.wikipedia.org/wiki/Komus%C5%8D" },
    { name: "The ascetic", text: "A reader tries to hold his balance as the books sway beneath him.", crop: [1694, 131, 258] },
    { name: "Baijiu", text: "The red flask on the book comes from the cover of episode 70.", crop: [1531, 896, 280], source: "https://www.youtube.com/watch?v=WbcKzCIfe4k" },
  ],
  [
    { name: "The ziggurat", text: "A stepped Mesopotamian temple tower stands behind Siduri’s tavern.", crop: [924, 280, 332] },
    { name: "Anubis and Horus", text: "Our two walkers have stepped out of the Egyptian judgement scene in the Papyrus of Hunefer.", crop: [1148, 370, 137], source: "https://commons.wikimedia.org/wiki/File:BD_Hunefer.jpg" },
    { name: "The winged scarab", text: "Above the beach is a symbol of Khepri, the Egyptian god of the rising sun.", crop: [1035, 120, 103], source: "https://en.wikipedia.org/wiki/Khepri" },
  ],
  [
    { name: "Diogenes’ dog", text: "He’s a beagle because of my own dog, Mannie, and our old dog, Butters.", crop: [1611, 652, 224] },
    { name: "The discarded bowl", text: "Diogenes is said to have thrown away his cup after watching a child drink from cupped hands.", crop: [1791, 1009, 141], source: "https://en.wikipedia.org/wiki/Diogenes" },
    { name: "The fossil", text: "A Burgess Shale fossil brings the question of evidence into the cave itself.", crop: [1635, 1031, 98], source: "https://commons.wikimedia.org/wiki/File:Burgess_Shale_Fossils.jpg" },
    { name: "Wandjina", text: "The faint figure on the cave wall represents a Wandjina, one of the ancestral beings of the Kimberley described by the Mowanjum community.", crop: [1590, 291, 198], source: "https://mowanjumarts.com/about/culture" },
    { name: "The Asherah jar", text: "Could this be a picture of the biblical God and his wife? An inscription at Kuntillet ʿAjrud mentions Yahweh and “his asherah”. Some scholars see the pair as Yahweh and the goddess Asherah. Others see two figures of the Egyptian god Bes.", crop: [78, 686, 154], source: "https://en.wikipedia.org/wiki/Kuntillet_Ajrud_inscriptions" },
    { name: "Ganesha", text: "A small bronze figure of the Hindu god dances beside a very modern copper mug.", crop: [445, 917, 216] },
  ],
  [
    { name: "On the water", text: "I imagined Jesus teaching his disciples as they set out on the Sea of Galilee.", crop: [820, 429, 355], source: "https://www.biblegateway.com/passage/?search=Mark+4%3A1&version=KJV" },
    { name: "The lighthouse", text: "Across the water is an imagined Alexandria, with the Pharos burning above the harbour.", crop: [1430, 224, 269] },
    { name: "The Rainbow Serpent", text: "Our interpretation of the Rainbow Serpent from Aboriginal Australian traditions winds behind the arches.", crop: [985, 76, 151] },
    { name: "The Alexamenos graffito", text: "Scratched into a wall in Rome, this caricature of a crucified figure with a donkey’s head may be the earliest surviving depiction of Jesus.", crop: [579, 387, 155], source: "https://en.wikipedia.org/wiki/Alexamenos_graffito" },
    { name: "Lagavulin 16", text: "My favourite whisky has a place of its own on the desk.", crop: [1055, 587, 278] },
    { name: "The drinks cabinet", text: "The shelves hold 96 miniatures. You can explore them individually below.", crop: [1714, 295, 360], source: "#cabinet" },
  ],
  [
    { name: "The launch tower", text: "The red tower and its swing arms belong to the Saturn V launch complex.", crop: [1188, 283, 550], source: "https://science.nasa.gov/wp-content/uploads/2023/09/Apollo_11.pdf#page=168" },
    { name: "Contact", text: "I borrowed the radio telescopes from Contact. The real Very Large Array is in New Mexico.", crop: [1669, 755, 217], source: "https://en.wikipedia.org/wiki/Contact_(1997_American_film)" },
    { name: "Iced coffee", text: "My tribute to the late nights I imagine went into that stack of code.", crop: [104, 923, 206] },
  ],
  [
    { name: "Zeus", text: "The Greek god crosses the sun with a thunderbolt in hand.", crop: [1546, 171, 342] },
    { name: "The elephants", text: "Look between the two adults. A calf is keeping pace with them.", crop: [1410, 635, 359] },
    { name: "The torii", text: "A Japanese shrine gate, inspired by the great torii at Itsukushima, marks the far horizon.", crop: [1725, 519, 386], source: "https://www.itsukushimajinja.jp/en/index.html" },
    { name: "Fairy", text: "The first of our three thieves is escaping with a bottle of Nikka. I took the liberty of supplying the drinks.", crop: [881, 900, 257] },
    { name: "The chariot wheel", text: "Count the twelve spokes as the chariot rolls past. There’s a second wheel hidden in the hub.", crop: [598, 524, 544] },
    { name: "The Dharma wheel", text: "I set this Buddhist emblem at the centre of a Hindu chariot. Its eight spokes represent the Noble Eightfold Path.", crop: [598, 524, 84], cutout: "dharma", source: "https://en.wikipedia.org/wiki/Dharmachakra" },
  ],
  [
    { name: "“I think”", text: "Darwin wrote those two words above his 1837 sketch of a branching tree of life.", crop: [1372, 321, 430], book: true, source: "https://www.cam.ac.uk/stories/darwins-tree-of-life" },
    { name: "Darwin on the beach", text: "Darwin walks along the shore while the finch leaves his notebook.", crop: [897, 818, 362] },
    { name: "The tortoise", text: "A Galápagos tortoise has taken a particular interest in the Johnnie Walker Black Label.", crop: [522, 854, 281] },
    { name: "The sieve", text: "The Scottish account sent the accused across the sea. Our version takes to the air.", crop: [390, 299, 173], source: "https://www.johngraycentre.org/wp-content/uploads/2021/11/Newes-From-Scotland.pdf#page=10" },
    { name: "The barrel", text: "Look for the small horns above the waves. The barrel story comes from testimony recorded in Denmark.", crop: [612, 630, 85], source: "https://www.livhelenewillumsen.no/res/Witchcraft%20Against.pdf#page=18" },
    { name: "The ship", text: "A storm gathers in the ship’s path. The royal voyages linked the Danish and Scottish accusations.", crop: [856, 532, 236], source: "https://www.gla.ac.uk/myglasgow/library/files/special/exhibns/month/aug2000.html" },
  ],
  [
    { name: "The finch", text: "The bird that left Darwin’s page has landed just above the books.", crop: [247, 648, 217] },
    { name: "The balloons", text: "Among the figures drifting past are Jesus, Anubis and the Buddha. See how many you recognise.", crop: [651, 104, 205] },
    { name: "The glasses", text: "Look closely. There’s a landscape in each lens. I’m usually more aware of the view than of the lenses I’m looking through.", crop: [543, 895, 369], cutout: "spectacles" },
    { name: "Peyote", text: "The small flowering cacti are peyote. They contain mescaline, a psychedelic that can change how we perceive the world.", crop: [1082, 969, 215], source: "https://en.wikipedia.org/wiki/Peyote" },
    { name: "The ayahuasca vine", text: "The twisting vine is caapi. The DMT in ayahuasca usually comes from the leaves of another plant, often chacruna.", crop: [1490, 146, 284], source: "https://en.wikipedia.org/wiki/Ayahuasca" },
    { name: "The microscope", text: "I spend most of the show examining other people’s ideas. Look where the microscope is pointing. This time I’m the specimen.", crop: [1754, 744, 328] },
    { name: "The statue", text: "The four-armed figure holding a conch and a lotus is a nod to one of my most prized possessions, a statue of Shiva I brought home from Bali. It lives on my bookshelf.", crop: [1700, 249, 437] },
  ],
];
