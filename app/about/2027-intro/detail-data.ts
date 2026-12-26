// Centre and diameter in the 1920 × 1080 frames or the full notebook.
// For very small details, display the original artwork instead of enlarging the film.
export type Detail = {
  name: string;
  text: string;
  crop: [number, number, number];
  source?: string;
  book?: boolean;
  cutout?: "dharma" | "ivory" | "scarab" | "fossil" | "bubbles" | "shelves";
};

// The first row is always visible. The enlarged viewer steps through the entire scene.
export const details: Detail[][] = [
  [
    {
      name: "The komusō", crop: [245, 369, 478],
      text: "For Japan’s komusō monks, playing the shakuhachi, a bamboo flute, could be a form of meditation.",
      source: "https://en.wikipedia.org/wiki/Komus%C5%8D",
    },
    {
      name: "The rings of eyes", crop: [965, 546, 961],
      text: "In Ezekiel’s vision, a wheel sits within a wheel and the rims are full of eyes.",
      source: "https://www.biblegateway.com/passage/?search=Ezekiel+1%3A16-18&version=KJV",
    },
    {
      name: "The ascetic", crop: [1703, 140, 277],
      text: "Some early Christian ascetics, known as stylites, lived on top of pillars. I’ve given ours a tower of books.",
      source: "https://en.wikipedia.org/wiki/Stylite",
    },
    {
      name: "The falling pages", crop: [1421, 190, 179],
      text: "One of the falling pages borrows a detail from the Great Isaiah Scroll.",
      source: "https://en.wikipedia.org/wiki/Isaiah_Scroll",
    },
    {
      name: "The last door", crop: [966, 631, 353],
      text: "The long lines of tiles all seem to meet at the same door.",
    },
    {
      name: "Baijiu", crop: [1530, 910, 293],
      text: "The red flask is a Chinese spirit from the cover of episode 70. Dr Aaron Adair and I discussed the search for extraterrestrial life. Keep an eye out for the radio telescopes when we get to Apollo.",
      source: "https://www.youtube.com/watch?v=WbcKzCIfe4k&t=444s",
    },
  ],
  [
    {
      name: "Gilgamesh", crop: [264, 275, 518],
      text: "The king of Uruk has fought monsters. What frightens him here is that the same thing that happened to his friend Enkidu will happen to him.",
      source: "https://en.wikipedia.org/wiki/Epic_of_Gilgamesh",
    },
    {
      name: "Siduri", crop: [1596, 339, 556],
      text: "In an early Babylonian telling, the tavern keeper urges Gilgamesh to eat, dance and pay attention to the child holding his hand.",
      source: "https://en.wikipedia.org/wiki/Siduri",
    },
    {
      name: "The ziggurat", crop: [926, 271, 365],
      text: "Ziggurats were stepped platforms built for temples in Mesopotamia.",
      source: "https://en.wikipedia.org/wiki/Ziggurat",
    },
    {
      name: "Anubis and Horus", crop: [1150, 375, 139],
      text: "In the judgement scene from the *Papyrus of Hunefer*, Anubis leads Hunefer to the scales and Horus presents him to Osiris.",
      source: "https://commons.wikimedia.org/wiki/File:BD_Hunefer.jpg",
    },
    {
      name: "The winged scarab", crop: [1035, 121, 108], cutout: "scarab",
      text: "The scarab evokes Khepri, the Egyptian god of the rising sun.",
      source: "https://en.wikipedia.org/wiki/Khepri",
    },
    {
      name: "The lion skin", crop: [244, 660, 449],
      text: "I’ve draped a lion over the shoulder of a man terrified of dying.",
    },
    {
      name: "The cups", crop: [1384, 805, 212],
      text: "The petals on the cups echo an Egyptian lotus chalice.",
      source: "https://en.wikipedia.org/wiki/Lotus_chalice",
    },
    {
      name: "The winged beasts", crop: [1155, 1030, 99], cutout: "ivory",
      text: "Our beasts echo the carved ivories found at Nimrud. Some of those furniture panels carried winged creatures and other motifs borrowed from Egyptian art.",
      source: "https://en.wikipedia.org/wiki/Nimrud_ivories",
    },
    {
      name: "The boat", crop: [661, 411, 242],
      text: "The sail on the horizon hints at Urshanabi, the boatman who helps Gilgamesh cross the Waters of Death.",
      source: "https://en.wikipedia.org/wiki/Urshanabi",
    },
    {
      name: "The red ribbon", crop: [966, 929, 246],
      text: "A red ribbon hangs from the ascetic’s books and turns up between the cups. I think of it as a bookmark. Look for it again in Darwin’s notebook and, finally, under the finch.",
    },
  ],
  [
    {
      name: "The duck–rabbit", crop: [725, 506, 1004],
      text: "The duck’s bill becomes the rabbit’s ears. Try switching between them.",
      source: "https://en.wikipedia.org/wiki/Rabbit%E2%80%93duck_illusion",
    },
    {
      name: "The front row", crop: [698, 846, 459],
      text: "Plato’s prisoners can only see what’s in front of them.",
      source: "https://en.wikipedia.org/wiki/Allegory_of_the_cave",
    },
    {
      name: "Diogenes’ dog", crop: [1645, 744, 488],
      text: "Diogenes was nicknamed the Dog. The Greek word behind “Cynic” means dog-like. The beagle is a nod to Mannie and our old dog, Butters. I wanted at least one philosopher in the room to get excited about a squirrel.",
      source: "https://iep.utm.edu/ancient-greek-philosophy/",
    },
    {
      name: "The fire", crop: [156, 471, 215],
      text: "In Plato’s story a fire behind the prisoners casts the shadows they take for reality.",
      source: "https://plato.stanford.edu/entries/plato-metaphysics/",
    },
    {
      name: "The discarded bowl", crop: [1794, 1003, 150],
      text: "Diogenes supposedly threw away his cup after seeing a child drink from cupped hands. Seeing a child scoop up lentils with bread cost him his bowl.",
      source: "https://en.wikisource.org/wiki/Lives_of_the_Eminent_Philosophers/Book_VI#Diogenes:~:text=One%20day%2C%20observing%20a%20child",
    },
    {
      name: "The fossil", crop: [1635, 1030, 98], cutout: "fossil",
      text: "That tiny impression comes from a photograph of a Burgess Shale fossil. Nobody in the cave saw this animal alive.",
      source: "https://commons.wikimedia.org/wiki/File:Burgess_Shale_Fossils.jpg",
    },
    {
      name: "Wandjina", crop: [1590, 291, 198],
      text: "The Mowanjum Aboriginal community in Western Australia’s Kimberley region describes Wandjina as ancestral beings who brought Law, language and culture.",
      source: "https://mowanjumarts.com/product-detail/wandjina",
    },
    {
      name: "The Asherah jar", crop: [78, 686, 154],
      text: "Could this be a picture of the biblical God and his wife? An inscription at Kuntillet ʿAjrud mentions Yahweh and “his asherah”. Some scholars see Yahweh and the goddess Asherah here.",
      source: "https://en.wikipedia.org/wiki/Kuntillet_Ajrud_inscriptions",
    },
    {
      name: "Ganesha", crop: [445, 917, 216],
      text: "Ganesha is widely revered in Hindu traditions as the remover of obstacles. I’ve put him beside three men who can’t turn around.",
      source: "https://en.wikipedia.org/wiki/Ganesha",
    },
  ],
  [
    {
      name: "The bunny", crop: [1360, 881, 259],
      text: "Compare the ears with the shadow in the cave. Our scribe has helpfully supplied a nose, whiskers and a mouth.",
    },
    {
      name: "On the water", crop: [820, 429, 355],
      text: "Jesus preaches from a boat on the Sea of Galilee. In Mark’s Gospel, the storm comes that evening as he and his disciples cross to the other shore.",
      source: "https://bible.usccb.org/bible/mark/4",
    },
    {
      name: "The Alexamenos graffito", crop: [583, 386, 181],
      text: "This Roman graffito mocks a worshipper by giving the crucified figure a donkey’s head. It is likely the earliest surviving depiction of Jesus on the cross.",
      source: "https://en.wikipedia.org/wiki/Alexamenos_graffito",
    },
    {
      name: "The lighthouse", crop: [1427, 216, 277],
      text: "The Pharos guided ships into Alexandria’s harbour and warned them of the shoals. A sailor could check the lighthouse against the rocks. How do I check the people I trust to guide me?",
      source: "https://en.wikipedia.org/wiki/Lighthouse_of_Alexandria",
    },
    {
      name: "The Rainbow Serpent", crop: [984, 80, 159],
      text: "Rainbow Serpent traditions vary across Aboriginal Australia. Here, the story runs right off the page and across the sky.",
      source: "https://en.wikipedia.org/wiki/Rainbow_Serpent",
    },
    {
      name: "Lagavulin 16", crop: [1072, 576, 313],
      text: "This Islay single malt is my favourite whisky.",
      source: "https://en.wikipedia.org/wiki/Lagavulin_distillery",
    },
    {
      name: "The drinks cabinet", crop: [1714, 418, 393], cutout: "shelves",
      text: "The scribes keep a record in ink. I’ve kept one in bottles, cans and cups. These miniatures come from the covers of our first 125 episodes.",
      source: "#cabinet",
    },
  ],
  [
    {
      name: "The Saturn V", crop: [1127, 518, 990],
      text: "The Saturn V carried Apollo 11 into Earth orbit.",
      source: "https://www.nasa.gov/learning-resources/for-kids-and-students/what-was-the-saturn-v/",
    },
    {
      name: "Contact", crop: [1668, 760, 225],
      text: "In *Contact*, Ellie Arroway picks up a signal at New Mexico’s Very Large Array.",
      source: "https://en.wikipedia.org/wiki/Contact_(1997_American_film)",
    },
    {
      name: "Iced coffee", crop: [108, 927, 212],
      text: "I imagined a few late nights behind that stack of code.",
    },
  ],
  [
    {
      name: "The chariot wheel", crop: [598, 524, 510],
      text: "In the *Mahabharata*, a twelve-spoked wheel represents the passage of a year.",
      source: "https://en.wikisource.org/wiki/The_Mahabharata/Book_1%3A_Adi_Parva/Section_3",
    },
    {
      name: "The Dharma wheel", crop: [598, 524, 84], cutout: "dharma",
      text: "Inside the chariot wheel I’ve placed a Buddhist Dharmachakra. Its eight spokes represent the Noble Eightfold Path, the Buddha’s teaching on the way out of suffering.",
      source: "https://en.wikipedia.org/wiki/Dharmachakra",
    },
    {
      name: "Fairy", crop: [881, 901, 250],
      text: "Red caps turn up in a Welsh account collected in *The Fairy-Faith in Celtic Countries*.",
      source: "https://www.gutenberg.org/cache/epub/34853/pg34853-images.html",
    },
    {
      name: "Zeus", crop: [1457, 142, 277],
      text: "Many ancient Greeks worshipped Zeus as the god of the sky. They believed he hurled the bolts of lightning they saw during storms.",
      source: "https://en.wikipedia.org/wiki/Zeus",
    },
    {
      name: "The elephants", crop: [1408, 633, 385],
      text: "I added the elephants because they appear to grieve their dead. Researchers have seen them return to the remains of other elephants and touch them with their trunks.",
      source: "https://profiles.si.edu/display/sro_153171",
    },
    {
      name: "The torii", crop: [1742, 522, 351],
      text: "A torii is a traditional Japanese gate that marks the entrance to sacred ground, usually at a Shinto shrine.",
      source: "https://d-museum.kokugakuin.ac.jp/bts/detail/?id=4017",
    },
  ],
  [
    {
      name: "“I think”", crop: [1372, 321, 430], book: true,
      text: "Darwin wrote those two words above a branching sketch in 1837.",
      source: "https://www.cam.ac.uk/stories/darwins-tree-of-life",
    },
    {
      name: "The four finches", crop: [957, 431, 538], book: true,
      text: "The four beaks come from Darwin’s 1845 account of the voyage.",
      source: "https://darwin-online.org.uk/converted/published/1845_Beagle_F14/1845_Beagle_F14.html",
    },
    {
      name: "Darwin on the beach", crop: [900, 820, 399],
      text: "I’ve put the familiar bearded Darwin on a beach he visited as a young man.",
      source: "https://www.nhm.ac.uk/our-science/services/collections/zoology/birds/skins/hms-beagle.html",
    },
    {
      name: "The tortoise", crop: [522, 849, 449],
      text: "The vice-governor told Darwin he could tell which island a tortoise came from just by looking at it.",
      source: "https://darwin-online.org.uk/converted/published/1845_Beagle_F14/1845_Beagle_F14.html",
    },
    {
      name: "The prickly pear", crop: [134, 137, 266],
      text: "A Galápagos giant tortoise will happily eat cactus pads. So there’s a perfectly reasonable meal growing at the edge of the frame. It’s unfortunate that somebody left the whisky within reach.",
      source: "https://www.galapagos.org/about_galapagos/biodiversity/",
    },
    {
      name: "The ship", crop: [855, 528, 249],
      text: "I’d expect to see *HMS Beagle* on Darwin’s horizon. This ship belongs to a different story. Storms disrupted the royal voyages of James VI and Anne of Denmark, and people were accused of causing them by witchcraft.",
      source: "https://www.gla.ac.uk/myglasgow/library/files/special/exhibns/month/aug2000.html",
    },
    {
      name: "The sieve", crop: [390, 299, 184],
      text: "Look at the cup in her hand. *Newes from Scotland* claims the accused sailed to North Berwick in sieves, drinking wine along the way.",
      source: "https://www.johngraycentre.org/wp-content/uploads/2021/11/Newes-From-Scotland.pdf#page=10",
    },
    {
      name: "The barrel", crop: [612, 630, 99],
      text: "Those little horns belong to a demon. In a Copenhagen interrogation, a woman described a spirit sent to the fleet in an empty beer barrel.",
      source: "https://www.livhelenewillumsen.no/res/Witchcraft%20Against.pdf#page=18",
    },
  ],
  [
    {
      name: "The finch", crop: [247, 648, 217],
      text: "The third finch has landed on a bookmark. I went looking for a better defence of my beliefs about creation and ended up changing my mind.",
    },
    {
      name: "The balloons", crop: [651, 104, 203],
      text: "Jesus, Anubis and the Buddha drift behind the title.",
    },
    {
      name: "The microscope", crop: [1754, 715, 331],
      text: "Follow the brass tube down towards the cup. I’ve spent most of the show examining other people’s ideas.",
    },
    {
      name: "Peyote", crop: [1082, 969, 215],
      text: "The little flowering cacti are peyote. They contain mescaline, a psychedelic, and peyote is a sacrament in the Native American Church.",
      source: "https://en.wikipedia.org/wiki/Peyote",
    },
    {
      name: "The ayahuasca vine", crop: [1500, 140, 274],
      text: "The twisting vine is caapi. In many ayahuasca preparations the DMT comes from the leaves of a different plant, often chacruna.",
      source: "https://en.wikipedia.org/wiki/Ayahuasca",
    },
    {
      name: "The statue", crop: [1700, 249, 437],
      text: "The lotus rises from muddy water, a symbol of purity. The figure holding it is a nod to one of my prized possessions, the statue of Shiva I brought home from Bali. It lives on my bookshelf.",
      source: "https://en.wikipedia.org/wiki/Sacred_lotus_in_religious_art",
    },
    {
      name: "The bubbles", crop: [941, 104, 207], cutout: "bubbles",
      text: "The three bubbles above the title are a nod to the original Deep Drinks logo.",
    },
  ],
];
