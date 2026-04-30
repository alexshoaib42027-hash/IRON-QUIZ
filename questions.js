/* ============================
   QUESTIONS DB v2 — WITH ICONS
   ============================ */
const QUESTIONS = {
    houses: {
        label: "Great Houses", icon: "#ico-castle", emoji: "🏰",
        desc: "Sigils, words, and seats of power",
        color: "#c8a84e", bgAccent: "rgba(200,168,78,0.08)",
        questions: [
            { q: "Which Great House rules from Winterfell as Wardens of the North?", o: ["Lannister","Stark","Baratheon","Targaryen"], a: 1, d: "easy", lore: "The Starks have ruled from Winterfell for thousands of years, claiming descent from Bran the Builder.", sigil: "#ico-wolf" },
            { q: "What are the words of House Stark?", o: ["Ours Is The Fury","Fire and Blood","Winter Is Coming","Hear Me Roar"], a: 2, d: "easy", lore: "Uniquely among the Great Houses, the Stark words are not a boast but a warning.", sigil: "#ico-wolf" },
            { q: "Which House's words are 'Fire and Blood'?", o: ["Baratheon","Martell","Lannister","Targaryen"], a: 3, d: "easy", lore: "The words reflect the Targaryen method of conquest — dragonfire — and their Valyrian blood.", sigil: "#ico-dragon" },
            { q: "What is the seat of House Greyjoy?", o: ["Harrenhal","Ten Towers","Pyke","Lordsport"], a: 2, d: "medium", lore: "Pyke is built on sea stacks connected by rope bridges, reflecting the Ironborn's bond with the sea.", sigil: "#ico-castle" },
            { q: "Which House holds The Eyrie atop the Mountains of the Moon?", o: ["Tully","Arryn","Baelish","Royce"], a: 1, d: "easy", lore: "The Eyrie is impregnable. Its sky cells are among the most feared dungeons in Westeros.", sigil: "#ico-castle" },
            { q: "Who is the Lord of Highgarden during the War of the Five Kings?", o: ["Mace Tyrell","Loras Tyrell","Willas Tyrell","Olenna Tyrell"], a: 0, d: "medium", lore: "Though Mace held the title, his mother Olenna was the true power behind House Tyrell.", sigil: "#ico-crown" },
            { q: "What are the official words of House Lannister?", o: ["We Do Not Sow","Hear Me Roar","A Lannister Always Pays","Growing Strong"], a: 1, d: "medium", lore: "'A Lannister always pays his debts' is their unofficial motto, but 'Hear Me Roar' is the true one.", sigil: "#ico-lion" },
            { q: "Which Great House rules Dorne from Sunspear?", o: ["Tyrell","Tully","Martell","Hightower"], a: 2, d: "easy", lore: "House Martell rules Dorne — the only kingdom never conquered by Aegon the Conqueror.", sigil: "#ico-shield" },
            { q: "What is the ancestral Valyrian steel sword of House Stark?", o: ["Longclaw","Ice","Dawn","Heartsbane"], a: 1, d: "medium", lore: "Ice was melted down by Tywin into two swords: Oathkeeper and Widow's Wail.", sigil: "#ico-sword" },
            { q: "Which House's unofficial motto is 'A Lannister always pays his debts'?", o: ["Baratheon","Stark","Lannister","Tyrell"], a: 2, d: "easy", lore: "This phrase is used both as a promise and a threat throughout the series.", sigil: "#ico-lion" }
        ]
    },
    characters: {
        label: "Characters", icon: "#ico-crown", emoji: "👤",
        desc: "Heroes, villains, and the cunning",
        color: "#e94560", bgAccent: "rgba(233,69,96,0.08)",
        questions: [
            { q: "Who served as Lord of Casterly Rock and Hand of the King?", o: ["Tywin Lannister","Jaime Lannister","Kevan Lannister","Tyrion Lannister"], a: 0, d: "easy", lore: "Tywin served as Hand to Aerys II and later to his grandson Joffrey.", sigil: "#ico-lion" },
            { q: "Which character is known as 'The Imp'?", o: ["Theon Greyjoy","Jaime Lannister","Tyrion Lannister","Petyr Baelish"], a: 2, d: "easy", lore: "Despite his brilliance, Tyrion received no credit for saving King's Landing.", sigil: "#ico-lion" },
            { q: "Who was Lord of Winterfell at the start of the series?", o: ["Robb Stark","Eddard Stark","Benjen Stark","Rickard Stark"], a: 1, d: "easy", lore: "Ned's execution sparked the War of the Five Kings.", sigil: "#ico-wolf" },
            { q: "Which character is called 'Littlefinger'?", o: ["Varys","Petyr Baelish","Bronn","Qyburn"], a: 1, d: "easy", lore: "Named for the small peninsula where his family held land.", sigil: "#ico-scroll" },
            { q: "Who is known as 'The Hound'?", o: ["Gregor Clegane","Sandor Clegane","Jorah Mormont","Brienne of Tarth"], a: 1, d: "easy", lore: "Sandor's face was burned by his brother Gregor, giving him a lifelong fear of fire.", sigil: "#ico-flame" },
            { q: "Who killed Tywin Lannister?", o: ["Jaime","Cersei","Tyrion","Arya"], a: 2, d: "medium", lore: "Tyrion killed his father with a crossbow after discovering his betrayal.", sigil: "#ico-lion" },
            { q: "Which knight is called 'The Kingslayer'?", o: ["Barristan Selmy","Loras Tyrell","Jaime Lannister","Arthur Dayne"], a: 2, d: "easy", lore: "Jaime killed Mad King Aerys, whom he was sworn to protect.", sigil: "#ico-sword" },
            { q: "Who is 'The Spider' and master of whisperers?", o: ["Littlefinger","Varys","Qyburn","Pycelle"], a: 1, d: "easy", lore: "Varys runs a vast spy network across two continents.", sigil: "#ico-scroll" },
            { q: "Which character says 'Valar Morghulis' to Arya Stark?", o: ["Daenerys","Syrio Forel","Jaqen H'ghar","Melisandre"], a: 2, d: "medium", lore: "'All men must die' — the greeting of the Faceless Men.", sigil: "#ico-flame" },
            { q: "Who forged Robert Baratheon's war hammer?", o: ["Tobho Mott","Gendry","Donal Noye","Mikken"], a: 2, d: "hard", lore: "Donal Noye later died defending Castle Black against a giant.", sigil: "#ico-stag" }
        ]
    },
    battles: {
        label: "Battles & Events", icon: "#ico-sword", emoji: "⚔️",
        desc: "Wars, weddings, and betrayals",
        color: "#ff6b35", bgAccent: "rgba(255,107,53,0.08)",
        questions: [
            { q: "What event is known as 'The Red Wedding'?", o: ["Joffrey's feast","Massacre at the Twins","Daenerys's wedding","Ramsay's wedding"], a: 1, d: "medium", lore: "Walder Frey violated sacred guest right by slaughtering Robb Stark and his bannermen.", sigil: "#ico-sword" },
            { q: "Who poisoned King Joffrey at the Purple Wedding?", o: ["Cersei","Sansa","Olenna Tyrell","Margaery"], a: 2, d: "hard", lore: "Olenna conspired with Littlefinger using poison from Sansa's hairnet.", sigil: "#ico-crown" },
            { q: "Who defended King's Landing at the Battle of the Blackwater?", o: ["Stannis","Tyrion Lannister","Joffrey","Jaime"], a: 1, d: "medium", lore: "Tyrion used wildfire to destroy Stannis's fleet, saving the capital.", sigil: "#ico-flame" },
            { q: "Who won the Battle of the Bastards?", o: ["Ramsay Bolton","Jon Snow","Petyr Baelish","Sansa Stark"], a: 1, d: "easy", lore: "Jon was saved by the Knights of the Vale at Sansa's request.", sigil: "#ico-wolf" },
            { q: "What destroyed the Great Sept of Baelor?", o: ["Dragonfire","Wildfire","Earthquake","Siege"], a: 1, d: "medium", lore: "Cersei ignited wildfire beneath the Sept, killing the High Sparrow and the Tyrells.", sigil: "#ico-flame" },
            { q: "Where did the Night King raise thousands of dead?", o: ["Castle Black","Hardhome","Beyond the Wall","Winterfell"], a: 1, d: "medium", lore: "Jon witnessed the Night King raise dead wildlings with a single gesture.", sigil: "#ico-flame" },
            { q: "Who killed the Night King?", o: ["Jon Snow","Daenerys","Arya Stark","Bran Stark"], a: 2, d: "easy", lore: "Arya used the Catspaw dagger — the same blade once meant to kill Bran.", sigil: "#ico-sword" },
            { q: "What rebellion overthrew the Targaryen dynasty?", o: ["War of Five Kings","Robert's Rebellion","Blackfyre Rebellion","Dance of Dragons"], a: 1, d: "easy", lore: "Robert killed Prince Rhaegar at the Trident, ending 283 years of Targaryen rule.", sigil: "#ico-stag" },
            { q: "Which city did Daenerys burn despite its surrender?", o: ["Meereen","Astapor","Volantis","King's Landing"], a: 3, d: "medium", lore: "Despite the bells ringing surrender, Daenerys chose fire and blood.", sigil: "#ico-dragon" },
            { q: "What volcanic cataclysm destroyed the Valyrian Freehold?", o: ["A great war","The Doom","A plague","A dragon war"], a: 1, d: "medium", lore: "The Fourteen Flames erupted simultaneously, destroying the greatest civilization in history.", sigil: "#ico-flame" }
        ]
    },
    lore: {
        label: "Deep Lore", icon: "#ico-scroll", emoji: "📜",
        desc: "Ancient history and hidden secrets",
        color: "#7b68ee", bgAccent: "rgba(123,104,238,0.08)",
        questions: [
            { q: "What is dragonglass also known as?", o: ["Valyrian steel","Obsidian","Moonstone","Firestone"], a: 1, d: "easy", lore: "Obsidian is one of the few substances that can kill White Walkers.", sigil: "#ico-flame" },
            { q: "Who built the Wall according to legend?", o: ["Aegon I","The Night King","Bran the Builder","The Children"], a: 2, d: "medium", lore: "Bran raised it 8,000 years ago with the help of giants and ancient magic.", sigil: "#ico-castle" },
            { q: "What is the Iron Throne forged from?", o: ["Gold","Valyrian steel","Swords of defeated kings","Dragon bones"], a: 2, d: "easy", lore: "Aegon forged it from 1,000 swords using Balerion the Black Dread's fire.", sigil: "#ico-crown" },
            { q: "Which Valyrian steel dagger nearly killed Bran Stark?", o: ["Longclaw","Catspaw","Dark Sister","Lady Forlorn"], a: 1, d: "hard", lore: "The Catspaw passed from Littlefinger to Bran to Arya, who slew the Night King.", sigil: "#ico-sword" },
            { q: "What ancient order has guarded the Wall for 8,000 years?", o: ["Kingsguard","Night's Watch","Golden Company","Faceless Men"], a: 1, d: "easy", lore: "By the series start, the Watch had dwindled to fewer than 1,000 brothers.", sigil: "#ico-shield" },
            { q: "Who created the White Walkers?", o: ["The Night King","Children of the Forest","First Men","Valyrians"], a: 1, d: "medium", lore: "The Children created them as a weapon against the First Men — and lost control.", sigil: "#ico-flame" },
            { q: "What language is 'Valar Morghulis' from?", o: ["Dothraki","Common Tongue","High Valyrian","Old Ghiscari"], a: 2, d: "medium", lore: "High Valyrian was the language of the Freehold and is still used in formal contexts.", sigil: "#ico-scroll" },
            { q: "How many regions actually make up the 'Seven Kingdoms'?", o: ["Seven","Eight","Nine","Six"], a: 2, d: "hard", lore: "There are nine regions — the 'Seven' refers to the kingdoms at the time of Aegon's Conquest.", sigil: "#ico-crown" },
            { q: "What are Weirwood trees known for?", o: ["Bearing fruit","Having carved faces","Growing in deserts","Producing steel"], a: 1, d: "easy", lore: "Weirwoods have faces carved by the Children and are sacred to the Old Gods.", sigil: "#ico-scroll" },
            { q: "What is the name of the vast continent east of Westeros?", o: ["Sothoryos","Ulthos","Essos","Yi Ti"], a: 2, d: "easy", lore: "Essos is home to the Free Cities, Dothraki Sea, and Slaver's Bay.", sigil: "#ico-scroll" }
        ]
    }
};
