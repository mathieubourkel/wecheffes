/* ============================================================
   THE CHEFFES: the only file to edit to add, change or remove one.

   id         short name without spaces or accents. It is also the name of her
              pictures: images/cheffes/ID.jpg (poster, 3:4), images/faces/ID.jpg
              (square, for the map) and images/dishes/ID.jpg (signature dish)
   lat, lng   her country on the map
   face       where her portrait sits around the map [x, y] (canvas 1308 x 960)
   credit     only for dish pictures found online: [text, link]. Delete the line
              once the picture is replaced by one of yours.
   ============================================================ */
const CHEFFES = [
  { id: "sozgin", name: "Sozgin", country: "Turkey", lat: 37.3, lng: 40.7, face: [738, 684],
    bio: ["Merhaba! I'm Sozgin, from Mardin, a city in the Kurdish region of Turkey, near the Syrian border. I have been cooking for my younger sisters and family since I was 16, but it took a few Kurdish and Turkish brunches for friends in Lisbon to realise my hobby could become a career.",
          "Let my homemade dishes take you to the old streets of Mardin."],
    dish: "Lahmacun", dishText: "Paper-thin flatbread with spiced minced meat, parsley and a squeeze of lemon.",
    credit: ["E4024, CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Lahmacun_and_lemon.jpg"] },
  { id: "wadad", name: "Wadad", country: "Lebanon", lat: 33.9, lng: 35.5, face: [906, 755],
    bio: ["Marhaba! I'm Wadad, from Beirut, Lebanon. Cooking has been my greatest friend through the toughest times of my life. My mother taught me everything I know, and I in turn want to pass this heritage on to my daughter Lea.",
          "We started our small mother-daughter business when we moved to Portugal and realised how hard it was to find the true tastes of Lebanese food here. We are loving it!"],
    dish: "Eggplant Fatteh", dishText: "Melting eggplant and toasted almonds, made for sharing." },
  { id: "pegah", name: "Pegah", country: "Iran", lat: 33, lng: 53, face: [846, 101],
    bio: ["Dorod! I'm Pegah, from Iran. I came to Portugal with my husband and daughter for a freer life, and for the future we wanted to give her. From the first day, the kitchen made this new place feel a bit more like home.",
          "In our culture, a guest is a gift from God. We cook chashmi, by the eye, and with sabr, patience. It is my way to share a piece of the home I miss so much."],
    dish: "Morasa Polo with Chicken", dishText: "Persian jewelled rice, as colourful as it sounds." },
  { id: "naima", name: "Naima", country: "Morocco", lat: 34, lng: -6.8, face: [648, 102],
    bio: ["Salam! I'm Naima, from Rabat, Morocco. I started working in private homes at 16, and that is where I learned to cook, one meal at a time. In 2009 I moved to Portugal with my husband, where we raised our four children.",
          "I began by cooking for the immigrant association I'm part of, and discovered how much people here loved my food. With patience and faith, inshallah, dreams can come true."],
    dish: "Beef Tagine with Plums and Apricots", dishText: "Slow-cooked and sweet-savoury, served with batbout, Moroccan pan bread." },
  { id: "carmen", name: "Carmen", country: "Angola", lat: -12, lng: 17.5, face: [645, 835],
    bio: ["Olá! I'm Carmen, from Angola. Where I come from, there are many stigmas around pursuing dreams and building a career, especially as a woman. I dream of showing young women that they can become whatever they choose.",
          "Cooking is more than a job and more than a hobby. It is passion, it is who I am, it is what I do with all my soul."],
    dish: "Calulu de Peixe", dishText: "Angolan fish stew with leafy greens and palm oil.",
    credit: ["elingunnur, CC BY 3.0", "https://commons.wikimedia.org/wiki/File:Calulu.jpg"] },
  { id: "fatou", name: "Fatou", country: "Senegal", lat: 14.5, lng: -15, face: [238, 167],
    bio: ["Nanga def! I'm Fatou, from Senegal. I raised ten children and cook for my family every day. In Senegal, a meal is meant to be shared, so we all eat from the same large platter, and there is always a little extra if a neighbour drops by.",
          "If I ask whether you enjoyed the food, you can reply \u201CDiaraw lak\u201D: it was worth the burns, in Wolof."],
    dish: "Chicken Yassa", dishText: "Chicken with lemon and slow-cooked onions, served with rice." },
  { id: "lina", name: "Lina", country: "Cabo Verde", lat: 15.1, lng: -23.6, face: [461, 807],
    bio: ["Olá! I'm Lina, from Cabo Verde and São Tomé and Príncipe. I learned to cook intuitively from my mother, the way African mothers often teach: few words, no measuring cups. You stand next to her, you watch, and one day your hands just know.",
          "I like to work with fresh produce from the community gardens grown by immigrants in Lisbon. Feel the morabeza, our own word for warmth and welcome."],
    dish: "Cachupa Rica", dishText: "The national stew of Cabo Verde: corn, beans, vegetables and meat, simmered for hours.",
    credit: ["Henryk Kotowski, CC BY 4.0, cropped", "https://commons.wikimedia.org/wiki/File:WiKi_CachupaEu.jpg"] },
  { id: "constanca", name: "Constança", country: "Portugal", lat: 39, lng: -8.5, face: [437, 105],
    bio: ["Olá! I'm Constança, from Lisbon, Portugal. I grew up in the city centre, in one of those neighbourhoods where neighbours are friends. I studied business communication, but my real passion has always been cooking.",
          "During the pandemic I gave my life a new direction and started my own business. Curiosity is essential in the kitchen, and that's how I learned."],
    dish: "Bacalhau com Natas", dishText: "Salt cod, potatoes and cream, baked until golden.",
    credit: ["Fpenteado, CC0", "https://commons.wikimedia.org/wiki/File:Bacalhau_com_natas.jpg"] },
  { id: "polly", name: "Polly", country: "Brazil", lat: -18.5, lng: -44, face: [249, 758],
    bio: ["Oi, gente! I'm Pollyanna, from Minas Gerais, Brazil. As the daughter of a seamstress, I planned to work in textiles and homeware design. Then the kitchen stole my heart.",
          "Back in Brazil, a table overflowing with \u201Csalgadinhos & docinhos\u201D meant being together. I want to recreate the joy of those moments through my food."],
    dish: "Feijão Tropeiro", dishText: "Beans, cassava flour, eggs and greens, the way they make them in Minas." },
  { id: "luz", name: "Luz", country: "Peru", lat: -10, lng: -76, face: [179, 553],
    bio: ["¡Hola! I'm Luz. My country starts with a P and its capital with an L. It could be Portugal, but it's... Peru! I was born in the Andes, in a culture closely tied to Pachamama, Mother Earth. When my family moved to Lima, my aunts became cooks and the kitchen became their territory.",
          "I arrived in Lisbon in 2017 and trained with the best Peruvian chefs in Portugal. Today I also run a Peruvian grocery shop with my sister."],
    dish: "Ceviche", dishText: "Fresh fish, lime, red onion and two kinds of corn." },
  { id: "minna", name: "Minna", country: "Hong Kong", lat: 22.3, lng: 114.2, face: [1165, 322],
    bio: ["Néih hóu! I'm Minna, from Hong Kong, where I was an artist, an actress above all. I learned to cook at university, to impress my classmates. My husband and I left a few years ago, worn out by the political tensions and the stressful rhythm of life.",
          "In Lisbon I started with dinners for friends, never thinking it could become a profession. I got better with every event, and today I am proud to call myself a Cheffe. To me a dish is like a painting: a culture, a history, the colours and textures of a land."],
    dish: "Hong Kong Braised Beef", dishText: "Tender beef, slowly braised with soy and spices.",
    credit: ["avlxyz, CC BY-SA 2.0", "https://www.flickr.com/photos/10559879@N00/371506118"] },
  { id: "ploy", name: "Ploy", country: "Thailand", lat: 15, lng: 101, face: [1165, 512],
    bio: ["Sawasdee ka! I'm Ploy, from Bangkok, Thailand. I grew up helping my grandmother cook for the family, and I have been doing it ever since.",
          "One day I packed my bag and went to work at one of the most famous Thai restaurants in Orlando, Florida. Now I live in Cascais, where I started my own Thai catering business."],
    dish: "Pad Thai", dishText: "Stir-fried rice noodles with prawns and fresh coriander." },
  { id: "sahida", name: "Sahida", country: "Bangladesh", lat: 24, lng: 90, face: [1030, 166],
    bio: ["Assalamu alaikum! I'm Sahida, from Sherpur, a small village in Bangladesh. As a child, I used to spend hours watching my mom in the kitchen. She taught me the beauty of food.",
          "For years I was a housewife and a mom. Now I want to own my identity and feel proud of myself. Creating recipes makes me happy."],
    dish: "Shahi Chicken Roast", dishText: "Chicken in a rich, creamy sauce, a favourite at Bangladeshi celebrations." },
  { id: "niyanta", name: "Niyanta", country: "India", lat: 21, lng: 78, face: [1093, 734],
    bio: ["Namaste! I'm Niyanta, from India. I have been a vegetarian since birth and I have many yummy recipes up my sleeve. My mother showed me how rich and diverse our vegetarian food is, and there is still so much to explore.",
          "To me, food carries the Indian teachings of love, inclusion and protection."],
    dish: "Chana Masala", dishText: "Chickpeas in a spiced tomato sauce, 100% vegetarian.",
    credit: ["Simon Law, CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Chana_masala.jpg"] },
  { id: "miriam", name: "Miriam", country: "Mexico", lat: 19, lng: -99, face: [122, 364],
    bio: ["¡Hola! We are Miriam and Milena, mother and daughter, from the state of Morelos, Mexico. Our recipes have been handed down for four generations, and Milena is the fourth.",
          "From colourful salsas to tortillas, tamales and tacos, our cooking celebrates the richness of Mexico. ¡Buen provecho!"],
    dish: "Tacos de Cochinita", dishText: "Slow-cooked pulled pork with achiote and pickled red onion.",
    credit: ["Canibalazzo, CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Tacos_de_cochinita.jpg"] }
];

/* The dishes passing by on the home page: [picture in images/plates, name, her id] */
const PLATES = [
  ["tahchin", "Tahchin", "pegah"],
  ["dumplings", "Royal Dumplings", "ploy"],
  ["thieb", "Thieboudienne", "fatou"],
  ["midye", "Midye Dolma", "sozgin"],
  ["walnut", "Bolo de Nozes", "constanca"],
  ["fishballs", "Curry Fishballs", "minna"],
  ["blighat", "Blighat", "naima"],
  ["moqueca", "Moqueca", "polly"],
  ["mukua", "Mukua Cheesecake", "carmen"],
  ["shrimps", "Tamarind Shrimps", "ploy"],
  ["dips", "Turkish Dips", "sozgin"]
];
