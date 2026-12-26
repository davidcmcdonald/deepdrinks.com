// Centre and diameter in the 1920 × 1080 frames or the full notebook.
// For very small details, display the original artwork instead of enlarging the film.
export type Detail = {
  name: string;
  text: string;
  crop: [number, number, number];
  source?: string;
  book?: boolean;
  cutout?: "dharma" | "spectacles" | "ivory" | "scarab" | "gospel" | "fossil";
};

// The first row is always visible. The enlarged viewer steps through the entire scene.
export const details: Detail[][] = [
  [
    {
      name: "The komusō", crop: [245, 369, 478],
      text: "For Japan’s komusō monks, playing the shakuhachi, a bamboo flute, could be a form of meditation. I might stop in the street to listen to music and find myself in the middle of someone’s spiritual practice.",
      source: "https://en.wikipedia.org/wiki/Komus%C5%8D",
    },
    {
      name: "The rings of eyes", crop: [965, 546, 961],
      text: "In Ezekiel’s vision, a wheel sits within a wheel and the rims are full of eyes. I love how familiar the Bible can seem until you try to draw something it describes.",
      source: "https://www.biblegateway.com/passage/?search=Ezekiel+1%3A16-18&version=KJV",
    },
    {
      name: "The ascetic", crop: [1703, 140, 277],
      text: "Some early Christian ascetics, known as stylites, lived on top of pillars. I’ve given ours a tower of books. I wonder which book I could pull from my own collection before the whole thing started to wobble.",
      source: "https://en.wikipedia.org/wiki/Stylite",
    },
    {
      name: "The falling pages", crop: [1421, 190, 179],
      text: "One of the falling pages borrows a detail from the Great Isaiah Scroll. Between the person who wrote those words and the Bible on my shelf are generations of people who took the trouble to copy them.",
      source: "https://en.wikipedia.org/wiki/Isaiah_Scroll",
    },
    {
      name: "The last door", crop: [966, 631, 353],
      text: "The long lines of tiles all seem to meet at the same door. That works because I’ve chosen where you’re standing. I can do much the same thing with the way I frame an interview question.",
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
      text: "The king of Uruk has fought monsters. What frightens him here is that the same thing that happened to his friend Enkidu will happen to him. I find that a much more recognisable kind of fear.",
      source: "https://en.wikipedia.org/wiki/Epic_of_Gilgamesh",
    },
    {
      name: "Siduri", crop: [1596, 339, 556],
      text: "In an early Babylonian telling, the tavern keeper urges Gilgamesh to eat, dance and pay attention to the child holding his hand. He’s looking for a way to live forever. She’s asking him who’s here now.",
      source: "https://en.wikipedia.org/wiki/Siduri",
    },
    {
      name: "Dr Pepper and dates", crop: [1713, 785, 256],
      text: "The can peeking out from behind the dates comes from the cover of our very first episode. I wanted the first drink people saw on Deep Drinks to turn up in one of the oldest stories we still tell.",
      source: "https://www.youtube.com/watch?v=VchYETH80vw",
    },
    {
      name: "The ziggurat", crop: [926, 271, 365],
      text: "Ziggurats were stepped platforms built for temples in Mesopotamia. There’s something striking about the scale here. We built mountains of brick to honour the gods, yet the question that brings us here fits across a table.",
      source: "https://en.wikipedia.org/wiki/Ziggurat",
    },
    {
      name: "Anubis and Horus", crop: [1150, 375, 139],
      text: "In the judgement scene from the *Papyrus of Hunefer*, Anubis leads Hunefer to the scales and Horus presents him to Osiris. On our beach, two guides to the afterlife stroll past a man trying to avoid it.",
      source: "https://commons.wikimedia.org/wiki/File:BD_Hunefer.jpg",
    },
    {
      name: "The winged scarab", crop: [1035, 121, 108], cutout: "scarab",
      text: "The scarab evokes Khepri, the Egyptian god of the rising sun. There’s something almost cruel about watching the sun come back every morning when the person you’re grieving won’t.",
      source: "https://en.wikipedia.org/wiki/Khepri",
    },
    {
      name: "The lion skin", crop: [244, 660, 449],
      text: "I’ve draped a lion over the shoulder of a man terrified of dying. All the strength that makes Gilgamesh such a formidable opponent is of very little use to him in this particular fight.",
    },
    {
      name: "The cups", crop: [1384, 805, 212],
      text: "The petals on the cups echo an Egyptian lotus chalice. There are two cups and one jar. That’s about as close as I could get to putting a pair of microphones on Siduri’s table.",
      source: "https://en.wikipedia.org/wiki/Lotus_chalice",
    },
    {
      name: "The winged beasts", crop: [1155, 1030, 99], cutout: "ivory",
      text: "Our beasts echo the carved ivories found at Nimrud. Some of those furniture panels carried winged creatures and other motifs borrowed from Egyptian art. Apparently I’m in good company mixing cultures at this table.",
      source: "https://en.wikipedia.org/wiki/Nimrud_ivories",
    },
    {
      name: "The boat", crop: [661, 411, 242],
      text: "The sail on the horizon hints at Urshanabi, the boatman who helps Gilgamesh cross the Waters of Death. The man who wants to escape death has to find a way across it.",
      source: "https://en.wikipedia.org/wiki/Urshanabi",
    },
    {
      name: "The red ribbon", crop: [966, 929, 246],
      text: "A red ribbon hangs from the ascetic’s books and turns up between the cups. I think of it as a bookmark. Look for it again in Darwin’s notebook and, finally, under the finch.",
    },
    {
      name: "The open jar", crop: [958, 648, 581],
      text: "The inside of the jar becomes the black silhouette on the cave wall. We go looking for what might lie on the other side of death and come out wondering how much we can trust our own eyes.",
    },
  ],
  [
    {
      name: "The duck–rabbit", crop: [725, 506, 1004],
      text: "The duck’s bill becomes the rabbit’s ears. Try switching between them. I can change what you see simply by naming the other animal, without moving a single line of the drawing.",
      source: "https://en.wikipedia.org/wiki/Rabbit%E2%80%93duck_illusion",
    },
    {
      name: "The front row", crop: [698, 846, 459],
      text: "Plato’s prisoners can only see what’s in front of them. Looking over their shoulders, we can see a little more of the cave. I wonder who might be looking over ours.",
      source: "https://en.wikipedia.org/wiki/Allegory_of_the_cave",
    },
    {
      name: "Diogenes’ dog", crop: [1645, 744, 488],
      text: "Diogenes was nicknamed the Dog. The Greek word behind “Cynic” means dog-like. The beagle is a nod to Mannie and our old dog, Butters. I wanted at least one philosopher in the room to get excited about a squirrel.",
      source: "https://iep.utm.edu/ancient-greek-philosophy/",
    },
    {
      name: "The fire", crop: [156, 471, 215],
      text: "In Plato’s story a fire behind the prisoners casts the shadows they take for reality. I spend a lot of time asking whether a claim is true. Sometimes it’s worth asking who put it in front of me.",
      source: "https://plato.stanford.edu/entries/plato-metaphysics/",
    },
    {
      name: "The discarded bowl", crop: [1794, 1003, 150],
      text: "Diogenes supposedly threw away his cup after seeing a child drink from cupped hands. Seeing a child scoop up lentils with bread cost him his bowl. I like that the children were teaching the philosopher.",
      source: "https://en.wikisource.org/wiki/Lives_of_the_Eminent_Philosophers/Book_VI#Diogenes:~:text=One%20day%2C%20observing%20a%20child",
    },
    {
      name: "The fossil", crop: [1635, 1030, 98], cutout: "fossil",
      text: "That tiny impression comes from a photograph of a Burgess Shale fossil. Nobody in the cave saw this animal alive. How much of its life could we piece together from the mark it left behind?",
      source: "https://commons.wikimedia.org/wiki/File:Burgess_Shale_Fossils.jpg",
    },
    {
      name: "Wandjina", crop: [1590, 291, 198],
      text: "The Mowanjum Aboriginal community in Western Australia’s Kimberley region describes Wandjina as ancestral beings who brought Law, language and culture. The faint figure on our wall is a reminder of how much I’d miss by looking at an image alone.",
      source: "https://mowanjumarts.com/product-detail/wandjina",
    },
    {
      name: "The Asherah jar", crop: [78, 686, 154],
      text: "Could this be a picture of the biblical God and his wife? An inscription at Kuntillet ʿAjrud mentions Yahweh and “his asherah”. Some scholars see Yahweh and the goddess Asherah here. Whether the words label the figures is itself disputed.",
      source: "https://en.wikipedia.org/wiki/Kuntillet_Ajrud_inscriptions",
    },
    {
      name: "Ganesha", crop: [445, 917, 216],
      text: "Ganesha is widely revered in Hindu traditions as the remover of obstacles. I’ve put him beside three men who can’t turn around. The obstacle I’d most like help with is an assumption I don’t realise I’ve made.",
      source: "https://en.wikipedia.org/wiki/Ganesha",
    },
    {
      name: "The copper mug", crop: [311, 947, 190],
      text: "From the mug and lime, I’d have guessed a Moscow Mule. The artwork comes from episode 85 with Kipp Davis. The drink was a Kentucky Mule, made with bourbon. A familiar shape can only tell you so much.",
      source: "https://www.youtube.com/watch?v=SdnJzGOYlh0&t=331s",
    },
    {
      name: "The painted vase", crop: [1841, 631, 156],
      text: "The dancers on the vase are a nod to the Greek symposium, a drinking party where guests might sing, argue or discuss philosophy. I suspect the idea for this podcast may have been taken.",
      source: "https://en.wikipedia.org/wiki/Symposium",
    },
    {
      name: "The Gospel", crop: [1874, 898, 92], cutout: "gospel",
      text: "In episode 59, biblical scholar Robert Myles offered to share the gospel with me. It turned out to be a Melbourne rye whisky. Look beside the beagle and you’ll see it just before we get to scripture.",
      source: "https://www.youtube.com/watch?v=1eAUX6WcvG4&t=123s",
    },
  ],
  [
    {
      name: "The bunny", crop: [1360, 881, 259],
      text: "Compare the ears with the shadow in the cave. Our scribe has helpfully supplied a nose, whiskers and a mouth. Anyone who inherits his drawing will have a much harder time seeing what the duck people were talking about.",
    },
    {
      name: "The second scribe", crop: [1320, 481, 315],
      text: "There’s another copyist working behind the first. If I found both scrolls and they agreed word for word, I’d want to know whether I had two independent witnesses or one man copying the other.",
    },
    {
      name: "The candle", crop: [1736, 727, 267],
      text: "In the cave, a flame helped create the illusion. Here, another flame helps a scribe record what he’s sure he saw. The better he can see his page, the more faithfully he can pass along a mistake.",
    },
    {
      name: "On the water", crop: [820, 429, 355],
      text: "In Mark’s Gospel, Jesus teaches from a boat while the crowd listens from shore. I’ve seated the disciples beside him. Between that boat and the desk in front of us, a spoken story has become a written one.",
      source: "https://www.biblegateway.com/passage/?search=Mark+4%3A1-2&version=KJV",
    },
    {
      name: "The Alexamenos graffito", crop: [583, 386, 181],
      text: "This Roman graffito mocks a worshipper with a drawing of a crucified figure with a donkey’s head. It may be the earliest surviving depiction of Jesus. Just beside it, I’ve given him a halo. Whose picture survives matters.",
      source: "https://en.wikipedia.org/wiki/Alexamenos_graffito",
    },
    {
      name: "The lighthouse", crop: [1427, 216, 277],
      text: "The Pharos guided ships into Alexandria’s harbour and warned them of the shoals. A sailor could check the lighthouse against the rocks. How do I check the people I trust to guide me?",
      source: "https://en.wikipedia.org/wiki/Lighthouse_of_Alexandria",
    },
    {
      name: "The Rainbow Serpent", crop: [984, 80, 159],
      text: "Dick Roughsey’s picture book tells how Goorialla shaped the landscape of Cape York. That telling inspired the serpent above our scribes. Rainbow Serpent traditions vary across Aboriginal Australia. Here, the story runs right off the page and across the sky.",
      source: "https://www.ncacl.org.au/atsi_resource/the-rainbow-serpent/",
    },
    {
      name: "Lagavulin 16", crop: [1072, 576, 313],
      text: "Michael Jones, a Christian apologist, and I both chose this Islay whisky for episode two. We could agree on what to pour long before we agreed on what to believe. It’s still my favourite.",
      source: "https://www.youtube.com/watch?v=QElTuAg90Ik&t=128s",
    },
    {
      name: "The drinks cabinet", crop: [1714, 418, 393],
      text: "The scribes keep a record in ink. I’ve kept one in bottles, cans and cups. These 96 miniatures come from the covers of our first 125 episodes. Two empty shelves leave room for the conversations to come.",
      source: "#cabinet",
    },
  ],
  [
    {
      name: "Margaret Hamilton", crop: [318, 348, 595],
      text: "The ascetic balances on his books. Hamilton rests a hand on a stack of code her team wrote. When we say “we went to the Moon”, I want to know who that first “we” includes.",
      source: "https://science.nasa.gov/people/margaret-hamilton/",
    },
    {
      name: "The Saturn V", crop: [1127, 518, 990],
      text: "The Saturn V carried Apollo 11 into Earth orbit. Then its third stage fired again to send the crew towards the Moon. Every time I watch the launch I think about how much still had to go right.",
      source: "https://www.nasa.gov/learning-resources/for-kids-and-students/what-was-the-saturn-v/",
    },
    {
      name: "The man in the Moon", crop: [1641, 220, 370],
      text: "Seeing a face in the markings on the Moon is a familiar example of pareidolia. That’s our tendency to find patterns in things. If you spotted me laughing up there, you were right. I put that one in.",
      source: "https://en.wikipedia.org/wiki/Pareidolia",
    },
    {
      name: "The launch tower", crop: [1254, 287, 554],
      text: "Watch the nine arms of the tower pull away in sequence. Some had to clear the rocket well before launch. Others stayed connected until liftoff. We’ve squeezed a remarkable piece of choreography into a fraction of a second.",
      source: "https://science.nasa.gov/wp-content/uploads/2023/09/Apollo_11.pdf#page=168",
    },
    {
      name: "Contact", crop: [1668, 760, 225],
      text: "In *Contact*, Ellie Arroway picks up a signal at New Mexico’s Very Large Array. Aaron Adair and I talked about the film and his time at SETI. How would we recognise a message from someone we’ve never met?",
      source: "https://www.youtube.com/watch?v=WbcKzCIfe4k&t=320s",
    },
    {
      name: "Iced coffee", crop: [108, 927, 212],
      text: "I imagined a few late nights behind that stack of code. The coffee is a nod to my interview with Seth Andrews. He had hot pumpkin tea. It was seven in the morning here and I wanted an iced coffee.",
      source: "https://www.youtube.com/watch?v=PUuV9vtD3sE&t=206s",
    },
  ],
  [
    {
      name: "Arjuna’s bow", crop: [297, 354, 403],
      text: "Arjuna is holding his bow. The moment in the *Bhagavad Gita* that stays with me is when he puts it down. How do you carry out your duty as a warrior when the people opposite you are family?",
      source: "https://vedabase.io/en/library/bg/1/46/",
    },
    {
      name: "The chariot wheel", crop: [598, 524, 510],
      text: "Elsewhere in the *Mahabharata*, a twelve-spoked wheel represents the passage of a year. I like the thought that while the wheel keeps turning, we’re still wrestling with many of the same moral questions thousands of years later.",
      source: "https://en.wikisource.org/wiki/The_Mahabharata/Book_1%3A_Adi_Parva/Section_3",
    },
    {
      name: "The Dharma wheel", crop: [598, 524, 84], cutout: "dharma",
      text: "Inside the chariot wheel I’ve placed a Buddhist Dharmachakra. Its eight spokes represent the Noble Eightfold Path, the Buddha’s teaching on the way out of suffering. One of those spokes, right speech, feels particularly relevant to a podcast.",
      source: "https://en.wikipedia.org/wiki/Dharmachakra",
    },
    {
      name: "Krishna at the reins", crop: [842, 299, 316],
      text: "Arjuna asks Krishna to drive between the two armies so he can see whom he’s about to fight. I love that the conversation begins with a request for a better view. It makes the decision harder.",
      source: "https://vedabase.io/en/library/bg/1/21-22/",
    },
    {
      name: "The parasol", crop: [228, 146, 287],
      text: "In Indian art, a parasol can signal royal authority. It tells us the man beneath it is a prince. What interests me is the moment someone with that much authority admits he doesn’t know what to do.",
      source: "https://en.wikipedia.org/wiki/Chatra_(umbrella)",
    },
    {
      name: "Fairy", crop: [881, 901, 250],
      text: "Red caps turn up in a Welsh account collected in *The Fairy-Faith in Celtic Countries*. Our three are running off with Nikka, a mojito and a glass of red. The drinks are my contribution to the folklore.",
      source: "https://www.gutenberg.org/cache/epub/34853/pg34853-images.html",
    },
    {
      name: "Zeus", crop: [1457, 142, 277],
      text: "Cover the thunderbolt. How sure are you that’s Zeus? A famous bronze in Athens lost whatever the god held in his hand. Scholars have debated whether it was Zeus’s thunderbolt or Poseidon’s trident.",
      source: "https://en.wikipedia.org/wiki/Artemision_Bronze",
    },
    {
      name: "The elephants", crop: [1408, 633, 385],
      text: "There’s a calf keeping pace with the adults. While Arjuna worries about the fate of his family, another family is quietly crossing the battlefield. It brings me back to the beagle in the cave. Whose experience counts?",
    },
    {
      name: "The torii", crop: [1742, 522, 351],
      text: "The gate recalls the great torii at Itsukushima, where worshippers once passed beneath it by boat. It brings me back to Asakusa. What changes for a person as they cross into a space they consider sacred?",
      source: "https://www.japan.travel/en/spot/887/",
    },
  ],
  [
    {
      name: "“I think”", crop: [1372, 321, 430], book: true,
      text: "Darwin wrote those two words above a branching sketch in 1837. Trace two distant tips back with your finger and the lines meet. The idea that different species can share an ancestor fits on a single page.",
      source: "https://www.cam.ac.uk/stories/darwins-tree-of-life",
    },
    {
      name: "The four finches", crop: [957, 431, 538], book: true,
      text: "The four beaks come from Darwin’s 1845 account of the voyage. Number three has grown a body and is about to leave the page. For me it’s the moment an idea I was studying started to change the way I lived.",
      source: "https://darwin-online.org.uk/converted/published/1845_Beagle_F14/1845_Beagle_F14.html",
    },
    {
      name: "Darwin on the beach", crop: [900, 820, 399],
      text: "I’ve put the familiar bearded Darwin on a beach he visited as a young man. And the birds that caught his attention there were mockingbirds. Back in England, John Gould recognised how closely related the finches were.",
      source: "https://www.nhm.ac.uk/our-science/services/collections/zoology/birds/skins/hms-beagle.html",
    },
    {
      name: "The tortoise", crop: [522, 849, 449],
      text: "The vice-governor told Darwin he could tell which island a tortoise came from just by looking at it. I’ve given ours a distinctive field mark. It’s the one drinking Johnnie Walker Black Label.",
      source: "https://darwin-online.org.uk/converted/published/1845_Beagle_F14/1845_Beagle_F14.html",
    },
    {
      name: "The prickly pear", crop: [134, 137, 266],
      text: "A Galápagos giant tortoise will happily eat cactus pads. So there’s a perfectly reasonable meal growing at the edge of the frame. It’s unfortunate that somebody left the whisky within reach.",
      source: "https://www.galapagos.org/about_galapagos/biodiversity/",
    },
    {
      name: "The drinks on the beach", crop: [145, 955, 245],
      text: "Recognise the square bottle? A fairy ran off with Nikka in the previous scene. It’s made it to the beach, alongside the copper mug from the cave. The bottle goes back to my conversation with Kipp Davis in episode 74.",
      source: "https://www.youtube.com/watch?v=7WQWqB1N04g&t=411s",
    },
    {
      name: "The ship", crop: [855, 528, 249],
      text: "I’d expect to see *HMS Beagle* on Darwin’s horizon. This ship belongs to a different story. Storms disrupted the royal voyages of James VI and Anne of Denmark, and people were accused of causing them by witchcraft.",
      source: "https://www.gla.ac.uk/myglasgow/library/files/special/exhibns/month/aug2000.html",
    },
    {
      name: "The sieve", crop: [390, 299, 184],
      text: "Look at the cup in her hand. *Newes from Scotland* claims the accused sailed to North Berwick in sieves, drinking wine along the way. I supplied the flying. The wine was already in the story.",
      source: "https://www.johngraycentre.org/wp-content/uploads/2021/11/Newes-From-Scotland.pdf#page=10",
    },
    {
      name: "The barrel", crop: [612, 630, 99],
      text: "Those little horns belong to a demon. In a Copenhagen interrogation, a woman described a spirit sent to the fleet in an empty beer barrel. A storm is evidence of bad weather. What would convince me that somebody sent it?",
      source: "https://www.livhelenewillumsen.no/res/Witchcraft%20Against.pdf#page=18",
    },
  ],
  [
    {
      name: "The finch", crop: [247, 648, 217],
      text: "The third finch has landed on a bookmark. I went looking for a better defence of my beliefs about creation and ended up changing my mind. That’s why I wanted the bird to follow me all the way home.",
    },
    {
      name: "The balloons", crop: [651, 104, 203],
      text: "Jesus, Anubis and the Buddha drift behind the title. Which face did you recognise first? As a former Pentecostal youth pastor, I suspect I could spot a crown of thorns at quite a distance.",
    },
    {
      name: "A cup of tea", crop: [1516, 903, 343],
      text: "That’s me in the tea. I ask guests to talk about some of the most personal parts of their lives while I sit comfortably behind a microphone. I may have exaggerated just how comfortable I am.",
    },
    {
      name: "The glasses", crop: [543, 895, 369], cutout: "spectacles",
      text: "Look closely. There’s a landscape in each lens. I find it much easier to spot the assumptions that colour someone else’s view of the world. Mine are the ones I’m looking through.",
    },
    {
      name: "The microscope", crop: [1754, 715, 331],
      text: "Follow the brass tube down towards the cup. I’ve spent most of the show examining other people’s ideas. For the last few seconds of the intro, I’m the specimen.",
    },
    {
      name: "The marble bust", crop: [202, 246, 403],
      text: "I can’t identify this philosopher from his beard and robes. I wonder how much more seriously you’d take a line of mine if I put his portrait next to it and attributed it to Socrates.",
    },
    {
      name: "Peyote", crop: [1082, 969, 215],
      text: "The little flowering cacti are peyote. They contain mescaline, a psychedelic, and peyote is a sacrament in the Native American Church. I’d want to know what an experience meant to someone before I tried to explain it.",
      source: "https://en.wikipedia.org/wiki/Peyote",
    },
    {
      name: "The ayahuasca vine", crop: [1500, 140, 274],
      text: "The twisting vine is caapi. In many ayahuasca preparations the DMT comes from the leaves of a different plant, often chacruna. Knowing what’s in the drink still leaves me wondering how to interpret what someone experienced.",
      source: "https://en.wikipedia.org/wiki/Ayahuasca",
    },
    {
      name: "The statue", crop: [1700, 249, 437],
      text: "The lotus rises from muddy water, a symbol of purity. The figure holding it is a nod to one of my most prized possessions, the statue of Shiva I brought home from Bali. It lives on my bookshelf.",
      source: "https://en.wikipedia.org/wiki/Sacred_lotus_in_religious_art",
    },
    {
      name: "The winged eye", crop: [414, 279, 174],
      text: "One last eye has escaped from the courtyard and acquired wings. By now you’ve seen a biblical vision, an optical illusion and a face on the Moon. Which ones did you spot without a hint?",
    },
    {
      name: "The books and the whisky", crop: [150, 794, 299],
      text: "The books that held up an ascetic now support a glass of whisky. If you wanted to explain the name Deep Drinks without saying a word, this little corner would do it.",
    },
    {
      name: "The bubbles", crop: [941, 104, 207],
      text: "Are they bubbles rising out of a drink or the start of a thought bubble? After all that trouble over the duck and the rabbit, I’m happy to leave this one open.",
    },
  ],
];
