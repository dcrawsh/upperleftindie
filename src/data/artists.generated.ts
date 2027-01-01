export type ArtistLink = {
  label: string;
  url: string;
};

export type ArtistRelease = {
  title: string;
  type: "album" | "track";
  released?: string;
  url: string;
};

export type Artist = {
  name: string;
  location?: string;
  bandcampUrl: string;
  image?: string;
  bio?: string;
  submittedGenre?: string;
  tags: string[];
  links: ArtistLink[];
  releases: ArtistRelease[];
};

export const artists: Artist[] = [
  {
    "name": "Fountain Park Apts.",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://fountainparkapts.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a1961118381_10.jpg",
    "bio": "booking/collabs/ saying hi: email: fountainparkaptsmusic@gmail.com",
    "submittedGenre": "Indie Folk",
    "tags": [
      "Indie Folk"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://fountainparkapts.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "DESERVE",
        "type": "album",
        "url": "https://fountainparkapts.bandcamp.com/album/deserve/"
      }
    ]
  },
  {
    "name": "Bad Quitters",
    "location": "Boise, Idaho",
    "bandcampUrl": "https://badquitters.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0042771447_10.jpg",
    "bio": "",
    "submittedGenre": "Post-punk",
    "tags": [
      "Post-punk"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://badquitters.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Bernie",
        "type": "track",
        "url": "https://badquitters.bandcamp.com/track/bernie"
      },
      {
        "title": "Sleep Now",
        "type": "track",
        "url": "https://badquitters.bandcamp.com/track/sleep-now"
      },
      {
        "title": "I'll Be Damned",
        "type": "album",
        "url": "https://badquitters.bandcamp.com/album/ill-be-damned"
      },
      {
        "title": "Hapax: Legomena",
        "type": "track",
        "url": "https://badquitters.bandcamp.com/track/hapax-legomena"
      },
      {
        "title": "Spend It All",
        "type": "track",
        "url": "https://badquitters.bandcamp.com/track/spend-it-all"
      },
      {
        "title": "Climb Inside and See",
        "type": "track",
        "url": "https://badquitters.bandcamp.com/track/climb-inside-and-see"
      }
    ]
  },
  {
    "name": "jackie tulsa",
    "location": "Seattle, Washington",
    "bandcampUrl": "https://jackietulsa.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0042171691_10.jpg",
    "bio": "moonlight music from the pacific northwest",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://jackietulsa.bandcamp.com/"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/jackietulsa/"
      },
      {
        "label": "open.spotify.com",
        "url": "https://open.spotify.com/artist/4kjmNs1nLtBPjfjAKvV9lJ?si=ftTH3WUxTjyFLQ5mdarFVA"
      }
    ],
    "releases": [
      {
        "title": "Good Year",
        "type": "album",
        "url": "https://jackietulsa.bandcamp.com/album/good-year"
      },
      {
        "title": "The Well",
        "type": "track",
        "url": "https://jackietulsa.bandcamp.com/track/the-well"
      },
      {
        "title": "ANA",
        "type": "track",
        "url": "https://jackietulsa.bandcamp.com/track/ana"
      },
      {
        "title": "GOD BLESS THE PNW",
        "type": "album",
        "url": "https://jackietulsa.bandcamp.com/album/god-bless-the-pnw"
      },
      {
        "title": "jackie tulsa mystery album",
        "type": "album",
        "url": "https://jackietulsa.bandcamp.com/album/jackie-tulsa-mystery-album"
      }
    ]
  },
  {
    "name": "Bory",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://bory.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0041974781_10.jpg",
    "bio": "\"absolutely okay\"",
    "submittedGenre": "Rock",
    "tags": [
      "Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://bory.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Never Turns To Night",
        "type": "album",
        "url": "https://bory.bandcamp.com/album/never-turns-to-night"
      },
      {
        "title": "We'll Burn That Bridge When We Get To It",
        "type": "track",
        "url": "https://bory.bandcamp.com/track/well-burn-that-bridge-when-we-get-to-it"
      },
      {
        "title": "Who's A Good Boy",
        "type": "album",
        "url": "https://bory.bandcamp.com/album/whos-a-good-boy"
      },
      {
        "title": "Sidelined EP",
        "type": "album",
        "url": "https://bory.bandcamp.com/album/sidelined-ep"
      }
    ]
  },
  {
    "name": "Kinzie Steele",
    "location": "Joseph, Oregon",
    "bandcampUrl": "https://kinziesteele.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0041809815_10.jpg",
    "bio": "Piano, Drums, Gongs, String Quartet. Music of Beauty, Healing and Energy.",
    "submittedGenre": "World / Global",
    "tags": [
      "World / Global"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://kinziesteele.bandcamp.com/"
      },
      {
        "label": "kinziesteele.com",
        "url": "https://kinziesteele.com"
      },
      {
        "label": "Instagram",
        "url": "https://instagram.com/kinziesteele"
      },
      {
        "label": "sethkinzie.com",
        "url": "https://sethkinzie.com"
      }
    ],
    "releases": [
      {
        "title": "Bright Violet",
        "type": "album",
        "url": "https://kinziesteele.bandcamp.com/album/bright-violet"
      },
      {
        "title": "When I Was A Tree",
        "type": "album",
        "url": "https://kinziesteele.bandcamp.com/album/when-i-was-a-tree"
      },
      {
        "title": "Brothers Retreat Seth Kinzie",
        "type": "album",
        "url": "https://kinziesteele.bandcamp.com/album/brothers-retreat"
      },
      {
        "title": "Memories Are Captured By Sensations Seth Kinzie",
        "type": "track",
        "url": "https://kinziesteele.bandcamp.com/track/memories-are-captured-by-sensations"
      },
      {
        "title": "The Half-Asian Inspiration Suite Seth Kinzie",
        "type": "album",
        "url": "https://kinziesteele.bandcamp.com/album/the-half-asian-inspiration-suite"
      }
    ]
  },
  {
    "name": "masonmctell",
    "location": "",
    "bandcampUrl": "https://masonmctell.bandcamp.com/",
    "image": "",
    "bio": "",
    "submittedGenre": "Americana",
    "tags": [
      "Americana"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://masonmctell.bandcamp.com/"
      }
    ],
    "releases": []
  },
  {
    "name": "Jochulina",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://jochulina.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0049248199_10.jpg",
    "bio": "pop music<3",
    "submittedGenre": "Indie Pop",
    "tags": [
      "Indie Pop"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://jochulina.bandcamp.com/"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/jo.chulina/"
      }
    ],
    "releases": [
      {
        "title": "whenudancewithme! (feat. Mikey Spirals) jochulina",
        "type": "track",
        "url": "https://jochulina.bandcamp.com/track/whenudancewithme-feat-mikey-spirals"
      },
      {
        "title": "GLASS jochulina",
        "type": "track",
        "url": "https://jochulina.bandcamp.com/track/glass"
      },
      {
        "title": "EXIT STRATEGY jochulina",
        "type": "album",
        "url": "https://jochulina.bandcamp.com/album/exit-strategy"
      },
      {
        "title": "GRRR jochulina",
        "type": "track",
        "url": "https://jochulina.bandcamp.com/track/grrr"
      },
      {
        "title": "Under The Sun jochulina",
        "type": "track",
        "url": "https://jochulina.bandcamp.com/track/under-the-sun"
      }
    ]
  },
  {
    "name": "Susurrus Station",
    "location": "Washington",
    "bandcampUrl": "https://susurrusstation.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0034757045_10.jpg",
    "bio": "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
    "submittedGenre": "Alternative",
    "tags": [
      "Alternative"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://susurrusstation.bandcamp.com/"
      },
      {
        "label": "susurrusstation.com",
        "url": "http://www.susurrusstation.com"
      },
      {
        "label": "Instagram",
        "url": "http://instagram.com/aio_soundings"
      },
      {
        "label": "Twitter",
        "url": "http://twitter.com/susurrusstation"
      }
    ],
    "releases": [
      {
        "title": "Mythomania",
        "type": "album",
        "url": "https://susurrusstation.bandcamp.com/album/mythomania"
      },
      {
        "title": "Mythomania",
        "type": "track",
        "url": "https://susurrusstation.bandcamp.com/track/mythomania"
      },
      {
        "title": "Point No Point",
        "type": "album",
        "url": "https://susurrusstation.bandcamp.com/album/point-no-point-2"
      },
      {
        "title": "Free Radio Memory",
        "type": "album",
        "url": "https://susurrusstation.bandcamp.com/album/free-radio-memory"
      },
      {
        "title": "Miss Anthropocene",
        "type": "album",
        "url": "https://susurrusstation.bandcamp.com/album/miss-anthropocene-2"
      },
      {
        "title": "Foxgloves",
        "type": "album",
        "url": "https://susurrusstation.bandcamp.com/album/foxgloves"
      }
    ]
  },
  {
    "name": "All Friends Here",
    "location": "Seattle, Washington",
    "bandcampUrl": "https://allfriendshere.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0044247687_10.jpg",
    "bio": "We're All Friends Here!",
    "submittedGenre": "Alternative",
    "tags": [
      "Alternative"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://allfriendshere.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Cowboy Heart",
        "type": "album",
        "url": "https://allfriendshere.bandcamp.com/album/cowboy-heart"
      },
      {
        "title": "11 Tons of Tire",
        "type": "track",
        "url": "https://allfriendshere.bandcamp.com/track/11-tons-of-tire"
      },
      {
        "title": "I Hate to Wait",
        "type": "album",
        "url": "https://allfriendshere.bandcamp.com/album/i-hate-to-wait"
      },
      {
        "title": "Houses, Dustbowl",
        "type": "album",
        "url": "https://allfriendshere.bandcamp.com/album/houses-dustbowl"
      },
      {
        "title": "The Demos",
        "type": "album",
        "url": "https://allfriendshere.bandcamp.com/album/the-demos"
      }
    ]
  },
  {
    "name": "Divorced Horses",
    "location": "Seattle, Washington",
    "bandcampUrl": "https://divorcedhorses.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0045860967_10.jpg",
    "bio": "3 little piggies who want to rock. some grunge, some jazz, some math, some funk, some ballad, some space, some soma.",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://divorcedhorses.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Alive and Well",
        "type": "album",
        "url": "https://divorcedhorses.bandcamp.com/album/alive-and-well"
      },
      {
        "title": "Also Oslo",
        "type": "track",
        "url": "https://divorcedhorses.bandcamp.com/track/also-oslo"
      },
      {
        "title": "Live at The Skylark",
        "type": "album",
        "url": "https://divorcedhorses.bandcamp.com/album/live-at-the-skylark"
      },
      {
        "title": "Divorce is Easy",
        "type": "album",
        "url": "https://divorcedhorses.bandcamp.com/album/divorce-is-easy"
      }
    ]
  },
  {
    "name": "Tiny Lion",
    "location": "Seattle, Washington",
    "bandcampUrl": "https://tiny-lion.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a3992341645_10.jpg",
    "bio": "Noisy indie-rock band with emo and math influences from life in the gloomy Pacific Northwest.",
    "submittedGenre": "Emo",
    "tags": [
      "Emo"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://tiny-lion.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Good Grades",
        "type": "album",
        "url": "https://tiny-lion.bandcamp.com/album/good-grades-2/"
      }
    ]
  },
  {
    "name": "Blip.",
    "location": "Seattle, Washington",
    "bandcampUrl": "https://blip206.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0046972322_10.jpg",
    "bio": "Blip. writes mostly emo songs in standard. We have a cat song, a car song, and a pizza song. Wow. FFO Braid, The Weakerthans, Joyce Manor, & Shinobu. Booking: blipblip.206@gmail youtu.be/_UPY5bcwRNg?si=rvRrjGI9pLIq7b25 ... more",
    "submittedGenre": "Emo",
    "tags": [
      "Emo"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://blip206.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Downfall (demo)",
        "type": "track",
        "url": "https://blip206.bandcamp.com/track/downfall-demo"
      },
      {
        "title": "A Mechanism For Action",
        "type": "album",
        "url": "https://blip206.bandcamp.com/album/a-mechanism-for-action"
      },
      {
        "title": "Field Day (EP)",
        "type": "album",
        "url": "https://blip206.bandcamp.com/album/field-day-ep"
      },
      {
        "title": "Long Term Plans (demo)",
        "type": "track",
        "url": "https://blip206.bandcamp.com/track/long-term-plans-demo"
      },
      {
        "title": "Field Day demos",
        "type": "album",
        "url": "https://blip206.bandcamp.com/album/field-day-demos"
      }
    ]
  },
  {
    "name": "Billy and the Dreamboats",
    "location": "Seattle, Washington",
    "bandcampUrl": "https://billyandthedreamboats.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0034294000_10.jpg",
    "bio": "60s inspired dreamy pop band based in Seattle, WA",
    "submittedGenre": "Indie Pop",
    "tags": [
      "Indie Pop"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://billyandthedreamboats.bandcamp.com/"
      },
      {
        "label": "billyandthedreamboats.com",
        "url": "http://billyandthedreamboats.com"
      }
    ],
    "releases": [
      {
        "title": "How Did You Get Here?",
        "type": "album",
        "url": "https://billyandthedreamboats.bandcamp.com/album/how-did-you-get-here"
      },
      {
        "title": "Hallucination Machine",
        "type": "album",
        "url": "https://billyandthedreamboats.bandcamp.com/album/hallucination-machine"
      },
      {
        "title": "Spiritual Staircase",
        "type": "album",
        "url": "https://billyandthedreamboats.bandcamp.com/album/spiritual-staircase"
      },
      {
        "title": "Cemetery",
        "type": "album",
        "url": "https://billyandthedreamboats.bandcamp.com/album/cemetery"
      }
    ]
  },
  {
    "name": "The Hoot Hoots",
    "location": "Seattle",
    "bandcampUrl": "https://thehoothoots.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0003990942_10.jpg",
    "bio": "Contact us at: thehoothoots@gmail.com Seattle power pop quartet The Hoot Hoots are irresistible party starters. Their songs are powered by fuzzy guitars, fuzzier keyboards, and headhum-inducing hooks, and all these combine in a glorious, slightly insane energy in both their live shows and in their newest EP, Rainbow Squadron. ... more",
    "submittedGenre": "Pop",
    "tags": [
      "Pop"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://thehoothoots.bandcamp.com/"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/thehoothoots/"
      },
      {
        "label": "Facebook",
        "url": "http://www.facebook.com/thehoothoots"
      }
    ],
    "releases": [
      {
        "title": "Rainbow Squadron",
        "type": "album",
        "url": "https://thehoothoots.bandcamp.com/album/rainbow-squadron"
      },
      {
        "title": "COLORPUNCH",
        "type": "album",
        "url": "https://thehoothoots.bandcamp.com/album/colorpunch"
      },
      {
        "title": "Feel The Cosmos",
        "type": "album",
        "url": "https://thehoothoots.bandcamp.com/album/feel-the-cosmos"
      },
      {
        "title": "Appetite For Distraction",
        "type": "album",
        "url": "https://thehoothoots.bandcamp.com/album/appetite-for-distraction"
      },
      {
        "title": "Silly Lecture Series",
        "type": "album",
        "url": "https://thehoothoots.bandcamp.com/album/silly-lecture-series"
      },
      {
        "title": "Roundhouse - single",
        "type": "track",
        "url": "https://thehoothoots.bandcamp.com/track/roundhouse-single"
      }
    ]
  },
  {
    "name": "Davey Bones",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://daveybones.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a1515154784_10.jpg",
    "bio": "10 track album",
    "submittedGenre": "Post-punk",
    "tags": [
      "Post-punk"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://daveybones.bandcamp.com/"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/daveybonesmusic/"
      },
      {
        "label": "Twitter",
        "url": "https://twitter.com/davey_music"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/daveybonesmusic"
      },
      {
        "label": "linktr.ee",
        "url": "https://linktr.ee/daveybonesmusic"
      }
    ],
    "releases": [
      {
        "title": "Davey Bones",
        "type": "album",
        "url": "https://daveybones.bandcamp.com/album/davey-bones/"
      }
    ]
  },
  {
    "name": "Shea Isely",
    "location": "Bellingham, Washington",
    "bandcampUrl": "https://sheaisely.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0045239171_10.jpg",
    "bio": "",
    "submittedGenre": "Singer-songwriter",
    "tags": [
      "Singer-songwriter"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://sheaisely.bandcamp.com/"
      },
      {
        "label": "sheaisely.com",
        "url": "http://sheaisely.com"
      }
    ],
    "releases": [
      {
        "title": "Over Like Days",
        "type": "track",
        "url": "https://sheaisely.bandcamp.com/track/over-like-days"
      },
      {
        "title": "Keep The Time",
        "type": "track",
        "url": "https://sheaisely.bandcamp.com/track/keep-the-time"
      },
      {
        "title": "Begin to Pack",
        "type": "track",
        "url": "https://sheaisely.bandcamp.com/track/begin-to-pack"
      },
      {
        "title": "Over Like Weeks",
        "type": "track",
        "url": "https://sheaisely.bandcamp.com/track/over-like-weeks"
      }
    ]
  },
  {
    "name": "Trashasaurus Rex",
    "location": "Seattle, Washington",
    "bandcampUrl": "https://trashasaurusrex.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a1461482586_10.jpg",
    "bio": "track by Trashasaurus Rex",
    "submittedGenre": "Punk",
    "tags": [
      "Punk"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://trashasaurusrex.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Trashasaurus Rex",
        "type": "track",
        "url": "https://trashasaurusrex.bandcamp.com/track/trashasaurus-rex/"
      }
    ]
  },
  {
    "name": "Slow Rosary",
    "location": "Seattle, Washington",
    "bandcampUrl": "https://slowrosary.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a2080647534_10.jpg",
    "bio": "deceptively secular band from southeast Louisiana now in northwest Washington",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://slowrosary.bandcamp.com/"
      },
      {
        "label": "slowrosary.com",
        "url": "http://slowrosary.com"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/slowrosary/"
      }
    ],
    "releases": [
      {
        "title": "ALL TROUT",
        "type": "album",
        "url": "https://slowrosary.bandcamp.com/album/all-trout/"
      }
    ]
  },
  {
    "name": "Treefrog",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://treefrogtheband.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0047268473_10.jpg",
    "bio": "Swamp Rockers.",
    "submittedGenre": "Rock",
    "tags": [
      "Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://treefrogtheband.bandcamp.com/"
      },
      {
        "label": "linktr.ee",
        "url": "https://linktr.ee/treefrogtheband"
      }
    ],
    "releases": [
      {
        "title": "Pixel",
        "type": "track",
        "url": "https://treefrogtheband.bandcamp.com/track/pixel"
      },
      {
        "title": "Treefrog",
        "type": "album",
        "url": "https://treefrogtheband.bandcamp.com/album/treefrog"
      }
    ]
  },
  {
    "name": "Shime",
    "location": "Seattle, Washington",
    "bandcampUrl": "https://shimetheband.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0044285001_10.jpg",
    "bio": "shime [ formerly king sheim ] is a seattle based musical project headed by celeste felsheim, composer, lyricist, performer and cornish college alum \"shime is a powerhouse of emotional intensity, delivering heartfelt sincerity in its lyrics and a chaotic performance that resonates with rebellious spirits everywhere.” shime is: celeste felsheim, eliza rosier, calla avery, and tristan white. ... more",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://shimetheband.bandcamp.com/"
      },
      {
        "label": "shimetheband.com",
        "url": "https://shimetheband.com"
      },
      {
        "label": "open.spotify.com",
        "url": "https://open.spotify.com/artist/11cJdPrN7HAU0BDQElELNp?si=m8CnuEV0R66O20QzgmQmlA"
      }
    ],
    "releases": [
      {
        "title": "Vulture's Wing",
        "type": "album",
        "url": "https://shimetheband.bandcamp.com/album/vultures-wing-2"
      },
      {
        "title": "Soulmate 500 [clean]",
        "type": "track",
        "url": "https://shimetheband.bandcamp.com/track/soulmate-500-clean"
      },
      {
        "title": "Spin The Spite",
        "type": "album",
        "url": "https://shimetheband.bandcamp.com/album/spin-the-spite"
      },
      {
        "title": "Right to the Bone",
        "type": "track",
        "url": "https://shimetheband.bandcamp.com/track/right-to-the-bone-2"
      },
      {
        "title": "Amends",
        "type": "track",
        "url": "https://shimetheband.bandcamp.com/track/amends"
      },
      {
        "title": "Celeste Live @ Cornish Playhouse 4.22.22",
        "type": "album",
        "url": "https://shimetheband.bandcamp.com/album/celeste-live-cornish-playhouse-42222"
      }
    ]
  },
  {
    "name": "kelpwanted",
    "location": "",
    "bandcampUrl": "https://kelpwanted.bandcamp.com/",
    "image": "",
    "bio": "",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://kelpwanted.bandcamp.com/"
      }
    ],
    "releases": []
  },
  {
    "name": "Glen",
    "location": "Seattle, Washington",
    "bandcampUrl": "https://itsglen.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0046976800_10.jpg",
    "bio": "Alex, Scott, Peter, Nate... Glen!",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://itsglen.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Where is Glen",
        "type": "album",
        "url": "https://itsglen.bandcamp.com/album/where-is-glen"
      },
      {
        "title": "Who is Glen",
        "type": "album",
        "url": "https://itsglen.bandcamp.com/album/who-is-glen"
      }
    ]
  },
  {
    "name": "Bandski",
    "location": "Seattle, Washington",
    "bandcampUrl": "https://bandski.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0040794500_10.jpg",
    "bio": "just a bandski playing our lil songskis in the big worldski",
    "submittedGenre": "Alternative",
    "tags": [
      "Alternative"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://bandski.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Closure",
        "type": "album",
        "url": "https://bandski.bandcamp.com/album/closure"
      },
      {
        "title": "Flightless Birds",
        "type": "track",
        "url": "https://bandski.bandcamp.com/track/flightless-birds-2"
      },
      {
        "title": "It's Loud in Here/Long Way Home (DEMO)",
        "type": "album",
        "url": "https://bandski.bandcamp.com/album/its-loud-in-here-long-way-home-demo"
      }
    ]
  },
  {
    "name": "Cedar Lange",
    "location": "Seattle, Washington",
    "bandcampUrl": "https://cedarlange.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0019928244_10.jpg",
    "bio": "trying out this music thing...",
    "submittedGenre": "Alternative",
    "tags": [
      "Alternative"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://cedarlange.bandcamp.com/"
      },
      {
        "label": "SoundCloud",
        "url": "https://soundcloud.com/ceda-lange"
      }
    ],
    "releases": [
      {
        "title": "practice tape (Andy's tape)",
        "type": "album",
        "url": "https://cedarlange.bandcamp.com/album/practice-tape-andys-tape"
      },
      {
        "title": "Helvetia covers Helvetia",
        "type": "album",
        "url": "https://cedarlange.bandcamp.com/album/helvetia-covers"
      },
      {
        "title": "wild combinations II",
        "type": "album",
        "url": "https://cedarlange.bandcamp.com/album/wild-combinations-ii"
      },
      {
        "title": "Magic Junction",
        "type": "album",
        "url": "https://cedarlange.bandcamp.com/album/magic-junction"
      },
      {
        "title": "wild combinations",
        "type": "album",
        "url": "https://cedarlange.bandcamp.com/album/wild-combinations"
      }
    ]
  },
  {
    "name": "slow pony",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://slowpony1.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a0735577736_10.jpg",
    "bio": "Hailing from the damp corners of Portland Oregon , Slow Pony rides the line between alt-country grit and hazy indie rock.",
    "submittedGenre": "Country / Alt-Country",
    "tags": [
      "Country / Alt-Country"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://slowpony1.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Jesus in a Snow Globe",
        "type": "track",
        "url": "https://slowpony1.bandcamp.com/track/jesus-in-a-snow-globe/"
      }
    ]
  },
  {
    "name": "Güero Brown",
    "location": "Seattle, Washington",
    "bandcampUrl": "https://guerobrown.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0040724683_10.jpg",
    "bio": "Güero Brown is an independent band based in Seattle, Washington.",
    "tags": [],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://guerobrown.bandcamp.com/"
      },
      {
        "label": "YouTube",
        "url": "https://www.youtube.com/channel/UC9MsS2OMBMALIN94mY4dsVQ"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/LeGueroBrown/"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/le_guero_brown/"
      }
    ],
    "releases": [
      {
        "title": "Bläu",
        "type": "album",
        "url": "https://guerobrown.bandcamp.com/album/bl-u"
      },
      {
        "title": "Güero Brown",
        "type": "album",
        "url": "https://guerobrown.bandcamp.com/album/g-ero-brown"
      }
    ]
  },
  {
    "name": "When We Met",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://whenwemet.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0043097012_10.jpg",
    "bio": "When We Met is a duo out of Portland, Oregon. Their collection of music ranges from alt rock, post punk, ethereal grunge to indie folk, dream pop bangers.",
    "submittedGenre": "Alternative",
    "tags": [
      "Alternative"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://whenwemet.bandcamp.com/"
      },
      {
        "label": "whenwemet.band",
        "url": "http://www.whenwemet.band"
      },
      {
        "label": "Twitter",
        "url": "http://www.twitter.com/whenwemetband"
      },
      {
        "label": "Facebook",
        "url": "http://www.facebook.com/whenwemetband"
      },
      {
        "label": "Instagram",
        "url": "https://instagram.com/whenwemetband/"
      }
    ],
    "releases": [
      {
        "title": "Past Lives",
        "type": "album",
        "url": "https://whenwemet.bandcamp.com/album/past-lives"
      },
      {
        "title": "Bizarre Love Triangle",
        "type": "track",
        "url": "https://whenwemet.bandcamp.com/track/bizarre-love-triangle"
      },
      {
        "title": "Seventeen",
        "type": "track",
        "url": "https://whenwemet.bandcamp.com/track/seventeen"
      },
      {
        "title": "Skinwalker Ranch",
        "type": "track",
        "url": "https://whenwemet.bandcamp.com/track/skinwalker-ranch"
      },
      {
        "title": "All I Want Now",
        "type": "track",
        "url": "https://whenwemet.bandcamp.com/track/all-i-want-now"
      },
      {
        "title": "Where Did They Come From?",
        "type": "album",
        "url": "https://whenwemet.bandcamp.com/album/where-did-they-come-from"
      }
    ]
  },
  {
    "name": "KING ROPES",
    "location": "Bozeman, montana",
    "bandcampUrl": "https://kingropes.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0041997329_10.jpg",
    "bio": "King Ropes’ 6th full length album, Idaho, is soaked in \"The Spirit of The West\". Whatever that means. Riffing on the idea of Idaho as a kind of misunderstood underdog, the band is more interested in evoking a world both remarkably gorgeous and harshly unforgiving. The band is carving out a sound for itself that reflects modern life in The American West — ... more",
    "submittedGenre": "Americana",
    "tags": [
      "Americana"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://kingropes.bandcamp.com/"
      },
      {
        "label": "kingropesband.com",
        "url": "http://kingropesband.com"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/kingropesband/"
      }
    ],
    "releases": [
      {
        "title": "The Unknown",
        "type": "album",
        "url": "https://kingropes.bandcamp.com/album/the-unknown"
      },
      {
        "title": "IDAHO King Ropes",
        "type": "album",
        "url": "https://kingropes.bandcamp.com/album/idaho"
      },
      {
        "title": "Super Natural",
        "type": "album",
        "url": "https://kingropes.bandcamp.com/album/super-natural"
      },
      {
        "title": "Way Out West",
        "type": "album",
        "url": "https://kingropes.bandcamp.com/album/way-out-west"
      },
      {
        "title": "Big Man on the TV",
        "type": "track",
        "url": "https://kingropes.bandcamp.com/track/big-man-on-the-tv-3"
      },
      {
        "title": "Go Back Where They Came From",
        "type": "album",
        "url": "https://kingropes.bandcamp.com/album/go-back-where-they-came-from"
      }
    ]
  },
  {
    "name": "My Head Is My Only House",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://mhimoh.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a2489355878_10.jpg",
    "bio": "American expressionist rock and roll band",
    "submittedGenre": "Rock",
    "tags": [
      "Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://mhimoh.bandcamp.com/"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/my_head_is_my_only_house/"
      }
    ],
    "releases": [
      {
        "title": "It Isn't You",
        "type": "album",
        "url": "https://mhimoh.bandcamp.com/album/it-isnt-you/"
      }
    ]
  },
  {
    "name": "Buddy Wynkoop",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://buddywynkoop.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0046557463_10.jpg",
    "bio": "Buddy Wynkoop is a six piece art punk outfit.",
    "submittedGenre": "Punk",
    "tags": [
      "Punk"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://buddywynkoop.bandcamp.com/"
      },
      {
        "label": "buddywynkoop.com",
        "url": "http://buddywynkoop.com"
      }
    ],
    "releases": [
      {
        "title": "Nouveau Riche",
        "type": "track",
        "url": "https://buddywynkoop.bandcamp.com/track/nouveau-riche"
      },
      {
        "title": "Better Than Botox",
        "type": "album",
        "url": "https://buddywynkoop.bandcamp.com/album/better-than-botox-2"
      },
      {
        "title": "Electric City",
        "type": "track",
        "url": "https://buddywynkoop.bandcamp.com/track/electric-city"
      },
      {
        "title": "G.S.M.T",
        "type": "track",
        "url": "https://buddywynkoop.bandcamp.com/track/g-s-m-t"
      },
      {
        "title": "Cleanest Dirty Shirt",
        "type": "track",
        "url": "https://buddywynkoop.bandcamp.com/track/cleanest-dirty-shirt"
      },
      {
        "title": "Stress Fracture",
        "type": "track",
        "url": "https://buddywynkoop.bandcamp.com/track/stress-fracture"
      }
    ]
  },
  {
    "name": "Rose Gerber",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://rosegerbermusic.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0041874492_10.jpg",
    "bio": "Based in Portland, OR, Rose Gerber is an American roots explorer, incorporating country, folk, rock, alt-rock, and alt-country into a seamless signature aesthetic, where cowboy boots meets Doc Martins.",
    "submittedGenre": "Country / Alt-Country",
    "tags": [
      "Country / Alt-Country"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://rosegerbermusic.bandcamp.com/"
      },
      {
        "label": "rosegerbermusic.com",
        "url": "http://www.rosegerbermusic.com"
      }
    ],
    "releases": [
      {
        "title": "They Can't Take the Music",
        "type": "album",
        "url": "https://rosegerbermusic.bandcamp.com/album/they-cant-take-the-music"
      },
      {
        "title": "Just Yesterday",
        "type": "track",
        "url": "https://rosegerbermusic.bandcamp.com/track/just-yesterday"
      },
      {
        "title": "Rock Star Baby",
        "type": "track",
        "url": "https://rosegerbermusic.bandcamp.com/track/rock-star-baby"
      },
      {
        "title": "Under the Bleachers",
        "type": "track",
        "url": "https://rosegerbermusic.bandcamp.com/track/under-the-bleachers"
      },
      {
        "title": "Untraveled Highway",
        "type": "album",
        "url": "https://rosegerbermusic.bandcamp.com/album/untraveled-highway"
      },
      {
        "title": "Memories Someday - EP",
        "type": "album",
        "url": "https://rosegerbermusic.bandcamp.com/album/memories-someday-ep"
      }
    ]
  },
  {
    "name": "Payne Fulcher",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://etfondle.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/blank.gif",
    "bio": "#noloudmusic",
    "submittedGenre": "Singer-songwriter",
    "tags": [
      "Singer-songwriter"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://etfondle.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Cow Palace E.T. Fondle",
        "type": "album",
        "url": "https://etfondle.bandcamp.com/album/cow-palace-2"
      },
      {
        "title": "The Jackson Press Payne Fulcher and Gabe Pelli",
        "type": "album",
        "url": "https://etfondle.bandcamp.com/album/the-jackson-press-2"
      },
      {
        "title": "Rough Wind E.T. Fondle & The Dan K. Moore Highway Band",
        "type": "album",
        "url": "https://etfondle.bandcamp.com/album/rough-wind-2"
      },
      {
        "title": "The Bacon's Lament E.T. Fondle and the Little Portland Players",
        "type": "album",
        "url": "https://etfondle.bandcamp.com/album/the-bacons-lament"
      },
      {
        "title": "I Will Take You to the Valley Where the Lily Does Not Toil and the Whirlwind Never Reaps",
        "type": "album",
        "url": "https://etfondle.bandcamp.com/album/i-will-take-you-to-the-valley-where-the-lily-does-not-toil-and-the-whirlwind-never-reaps"
      },
      {
        "title": "Our Dear Old Wake Forest E.T. Fondle",
        "type": "album",
        "url": "https://etfondle.bandcamp.com/album/our-dear-old-wake-forest"
      }
    ]
  },
  {
    "name": "New Victorian",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://newvictorian.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a0524182842_10.jpg",
    "bio": "Rooted in the rainy hush of Portland, Oregon, New Victorian crafts ethereal music for the spaces in between. Like a dream you’re not quite ready to leave, they blend earnest, heart-pinned-to-the-sleeve songwriting with explosive sonic exploration, weaving a soundscape that is both intimate and otherworldly. ... more",
    "submittedGenre": "Shoegaze / Dream Pop",
    "tags": [
      "Shoegaze / Dream Pop"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://newvictorian.bandcamp.com/"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/NewVictorianmuzak/"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/new_victorian.music/"
      },
      {
        "label": "newvictorian.net",
        "url": "https://www.newvictorian.net"
      }
    ],
    "releases": [
      {
        "title": "Spring",
        "type": "album",
        "url": "https://newvictorian.bandcamp.com/album/spring/"
      }
    ]
  },
  {
    "name": "BLISTER",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://blisterpdx.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0047953599_10.jpg",
    "bio": "heavy synth punk",
    "submittedGenre": "Punk",
    "tags": [
      "Punk"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://blisterpdx.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Early Onset",
        "type": "album",
        "url": "https://blisterpdx.bandcamp.com/album/early-onset-2"
      },
      {
        "title": "s/t",
        "type": "album",
        "url": "https://blisterpdx.bandcamp.com/album/s-t"
      }
    ]
  },
  {
    "name": "The Eye See You's",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://theeyeseeyous.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a2665819497_10.jpg",
    "bio": "Formed in 2024 in Portland, OR by dueling guitarist/vocalists John Rivers and Leila Siegel, as well as drummer David Orozco, the Eye See You's draw from an eclectic and diverse mix of influences to create a sound that is uniquely their own, bridging the gaps between virtuosity, emotional catharsis, danceability, lush guitar textures, and pure rock fury. ... more",
    "submittedGenre": "Rock",
    "tags": [
      "Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://theeyeseeyous.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Time For Turbulence",
        "type": "album",
        "url": "https://theeyeseeyous.bandcamp.com/album/time-for-turbulence/"
      }
    ]
  },
  {
    "name": "Bike Fight",
    "location": "Eugene, Oregon",
    "bandcampUrl": "https://bikefightband.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a2665990410_10.jpg",
    "bio": "Just some good ol' boys, never meanin' no harm.",
    "submittedGenre": "Rock",
    "tags": [
      "Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://bikefightband.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Bright Future",
        "type": "album",
        "url": "https://bikefightband.bandcamp.com/album/bright-future/"
      }
    ]
  },
  {
    "name": "Trash Panda Go Kart",
    "location": "Seattle, Washington",
    "bandcampUrl": "https://trashpandagokart.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0043974662_10.jpg",
    "bio": "power twee lesbian raccoon rock from Zinnia & Selena on the Island of Misfit Toys the moon is our bass player, raccoons are the only gods you need \"herstory in the making\" \"chaotic cartooniness turned up to 11\" \"heavy yet whimsical\" ... more",
    "submittedGenre": "Punk",
    "tags": [
      "Punk"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://trashpandagokart.bandcamp.com/"
      },
      {
        "label": "trashpandagokart.com",
        "url": "https://trashpandagokart.com/"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/trashpandagokart/"
      }
    ],
    "releases": [
      {
        "title": "Maybe Don't - single (2026)",
        "type": "track",
        "url": "https://trashpandagokart.bandcamp.com/track/maybe-dont-single-2026"
      },
      {
        "title": "The Rainbow Connection - single",
        "type": "track",
        "url": "https://trashpandagokart.bandcamp.com/track/the-rainbow-connection-single"
      },
      {
        "title": "Happy When It Rains - single",
        "type": "track",
        "url": "https://trashpandagokart.bandcamp.com/track/happy-when-it-rains-single"
      },
      {
        "title": "live raccoons inside",
        "type": "album",
        "url": "https://trashpandagokart.bandcamp.com/album/live-raccoons-inside"
      },
      {
        "title": "RACCOON GODS (The Single)",
        "type": "track",
        "url": "https://trashpandagokart.bandcamp.com/track/raccoon-gods-the-single"
      },
      {
        "title": "Diamonds (2023) - single",
        "type": "track",
        "url": "https://trashpandagokart.bandcamp.com/track/diamonds-2023-single"
      }
    ]
  },
  {
    "name": "Lions of the Interstate",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://lionsoftheinterstate.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0043714849_10.jpg",
    "bio": "The combined talents of Braxeling mainstays Ben Alberts, Arturo Diaz, Kyla Henry, Rich Millward and Jeremy Petersen. The band has released its second full-length, \"Blossom,\" an eclectic array of dreamy-pop greatness.",
    "submittedGenre": "Indie Pop",
    "tags": [
      "Indie Pop"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://lionsoftheinterstate.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Blossom",
        "type": "album",
        "url": "https://lionsoftheinterstate.bandcamp.com/album/blossom"
      },
      {
        "title": "Strange Moods",
        "type": "album",
        "url": "https://lionsoftheinterstate.bandcamp.com/album/strange-moods"
      },
      {
        "title": "Strange Empires",
        "type": "album",
        "url": "https://lionsoftheinterstate.bandcamp.com/album/strange-empires"
      },
      {
        "title": "Lost in Spokane",
        "type": "album",
        "url": "https://lionsoftheinterstate.bandcamp.com/album/lost-in-spokane"
      },
      {
        "title": "Hug Point + Death/Love",
        "type": "album",
        "url": "https://lionsoftheinterstate.bandcamp.com/album/hug-point-death-love"
      },
      {
        "title": "Lions of the Interstate",
        "type": "album",
        "url": "https://lionsoftheinterstate.bandcamp.com/album/lions-of-the-interstate"
      }
    ]
  },
  {
    "name": "Well Kinda",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://wellkinda.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a3283650272_10.jpg",
    "bio": "track by Well Kinda",
    "submittedGenre": "Rock",
    "tags": [
      "Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://wellkinda.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Cocaine",
        "type": "track",
        "url": "https://wellkinda.bandcamp.com/track/cocaine/"
      }
    ]
  },
  {
    "name": "great year",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://greatyear.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0032612564_10.jpg",
    "bio": "Recreational Sadness League Champs since 2022 Alex. Sean. Gray. Keagan.",
    "submittedGenre": "Emo",
    "tags": [
      "Emo"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://greatyear.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Sleep All Day",
        "type": "track",
        "url": "https://greatyear.bandcamp.com/track/sleep-all-day"
      },
      {
        "title": "Safer Tonight",
        "type": "track",
        "url": "https://greatyear.bandcamp.com/track/safer-tonight"
      }
    ]
  },
  {
    "name": "Reign Cycle",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://reigncycle.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a1572774560_10.jpg",
    "bio": "Born in the brains of two young men under a teary sky. Nursed from the front seats of a compact car and the garage of a mansion to Portland's ever-reaching natural beauty and its steadfast inspiration. Set free with integrity and purpose. Given with love. ... more",
    "submittedGenre": "Rock",
    "tags": [
      "Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://reigncycle.bandcamp.com/"
      },
      {
        "label": "Facebook",
        "url": "http://www.facebook.com/reigncycle"
      }
    ],
    "releases": [
      {
        "title": "Solstice",
        "type": "album",
        "url": "https://reigncycle.bandcamp.com/album/solstice/"
      }
    ]
  },
  {
    "name": "Glass Suburban",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://glasssuburban.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0039746000_10.jpg",
    "bio": "Semi-nostalgic indie rock from Portland and its various and sundry suburbs. Sounds like offset guitars and lazy afternoons in the mid-nineties.",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://glasssuburban.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Glass Suburban",
        "type": "album",
        "url": "https://glasssuburban.bandcamp.com/album/glass-suburban"
      },
      {
        "title": "EP6 + Singles",
        "type": "album",
        "url": "https://glasssuburban.bandcamp.com/album/ep6-singles"
      },
      {
        "title": "EP5 + Singles",
        "type": "album",
        "url": "https://glasssuburban.bandcamp.com/album/ep5-singles"
      },
      {
        "title": "EP4 + Singles",
        "type": "album",
        "url": "https://glasssuburban.bandcamp.com/album/ep4-singles"
      },
      {
        "title": "EP3 + Singles",
        "type": "album",
        "url": "https://glasssuburban.bandcamp.com/album/ep3-singles"
      },
      {
        "title": "EP2 + Singles",
        "type": "album",
        "url": "https://glasssuburban.bandcamp.com/album/ep2-singles"
      }
    ]
  },
  {
    "name": "Terrible Pop",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://terriblepop.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0047050821_10.jpg",
    "bio": "Terrible Pop is a band from Portland, OR. Songs with heart under the hood. Somewhere between stupid and sincere. Thank you for your time. Instagram: @terrible.pop Booking/questions/critique: terriblepopmusic@gmail.com ... more",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://terriblepop.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "III",
        "type": "album",
        "url": "https://terriblepop.bandcamp.com/album/iii-2"
      },
      {
        "title": "Not Mine (Covers Album)",
        "type": "album",
        "url": "https://terriblepop.bandcamp.com/album/not-mine-covers-album"
      },
      {
        "title": "Terrible Pop II",
        "type": "album",
        "url": "https://terriblepop.bandcamp.com/album/terrible-pop-ii"
      },
      {
        "title": "Terrible Pop",
        "type": "album",
        "url": "https://terriblepop.bandcamp.com/album/terrible-pop"
      },
      {
        "title": "DEMO",
        "type": "album",
        "url": "https://terriblepop.bandcamp.com/album/demo"
      }
    ]
  },
  {
    "name": "The Quick & Easy Boys",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://thequickandeasyboys.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0048996217_10.jpg",
    "bio": "The Quick & Easy Boys are a power-trio from Portland, OR. Too weird to fit in since 2004.",
    "submittedGenre": "Rock",
    "tags": [
      "Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://thequickandeasyboys.bandcamp.com/"
      },
      {
        "label": "Instagram",
        "url": "http://instagram.com/thequickandeasyboys"
      },
      {
        "label": "Facebook",
        "url": "http://facebook.com/thequickandeasyboys"
      },
      {
        "label": "itunes.apple.com",
        "url": "https://itunes.apple.com/us/artist/the-quick-easy-boys/id371514335"
      },
      {
        "label": "YouTube",
        "url": "http://YouTube.com/thequickandeasyboys"
      }
    ],
    "releases": []
  },
  {
    "name": "fields of silver",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://fieldsofsilver.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0042372437_10.jpg",
    "bio": "grunge-y folk from the PNW",
    "submittedGenre": "Folk",
    "tags": [
      "Folk"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://fieldsofsilver.bandcamp.com/"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/fieldsofsilverband/"
      },
      {
        "label": "fieldsofsilver.net",
        "url": "http://fieldsofsilver.net"
      }
    ],
    "releases": [
      {
        "title": "delicate flowers & bloody demos",
        "type": "album",
        "url": "https://fieldsofsilver.bandcamp.com/album/delicate-flowers-bloody-demos"
      },
      {
        "title": "delicate flowers & bloody teeth",
        "type": "album",
        "url": "https://fieldsofsilver.bandcamp.com/album/delicate-flowers-bloody-teeth"
      },
      {
        "title": "fear of falling",
        "type": "album",
        "url": "https://fieldsofsilver.bandcamp.com/album/fear-of-falling"
      },
      {
        "title": "song for a broken man / underground",
        "type": "album",
        "url": "https://fieldsofsilver.bandcamp.com/album/song-for-a-broken-man-underground"
      },
      {
        "title": "flashes",
        "type": "track",
        "url": "https://fieldsofsilver.bandcamp.com/track/flashes-4"
      },
      {
        "title": "summer rain",
        "type": "track",
        "url": "https://fieldsofsilver.bandcamp.com/track/summer-rain-3"
      }
    ]
  },
  {
    "name": "The Upkeeps",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://theupkeeps.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0025926557_10.jpg",
    "bio": "\"The Upkeeps are one of the most entertaining bands on the Portland rock scene today. From catchy hooks to their signature look, wild gestures, and non-stop crowd interaction, The Upkeeps play every show like a sold-out arena set.\" - PDX Presents SYE VILES- VOCALS/GUITAR AARON BRIXTON- LEADS OLIVER SWEET- BASS KURT DOPAMINE- DRUMS ... more",
    "submittedGenre": "Rock",
    "tags": [
      "Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://theupkeeps.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Voices The UpKeeps",
        "type": "track",
        "url": "https://theupkeeps.bandcamp.com/track/voices"
      },
      {
        "title": "I Want You Around The UpKeeps",
        "type": "track",
        "url": "https://theupkeeps.bandcamp.com/track/i-want-you-around"
      },
      {
        "title": "Hear Me Out",
        "type": "track",
        "url": "https://theupkeeps.bandcamp.com/track/hear-me-out"
      },
      {
        "title": "A Girl I Used To Know",
        "type": "track",
        "url": "https://theupkeeps.bandcamp.com/track/a-girl-i-used-to-know"
      },
      {
        "title": "Secrets",
        "type": "track",
        "url": "https://theupkeeps.bandcamp.com/track/secrets"
      },
      {
        "title": "Down N' Out",
        "type": "track",
        "url": "https://theupkeeps.bandcamp.com/track/down-n-out"
      }
    ]
  },
  {
    "name": "Orbit 17",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://orbit17.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0046077147_10.jpg",
    "bio": "Orbit 17 weaves catchy melodies, funky rhythms and hypnotic grooves into intricate electro-rock.",
    "submittedGenre": "Electronic",
    "tags": [
      "Electronic"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://orbit17.bandcamp.com/"
      },
      {
        "label": "SoundCloud",
        "url": "https://soundcloud.com/orbit17music"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/orbit17music/"
      },
      {
        "label": "Twitter",
        "url": "https://twitter.com/Orbit17music"
      }
    ],
    "releases": [
      {
        "title": "Betrayer",
        "type": "album",
        "url": "https://orbit17.bandcamp.com/album/betrayer"
      },
      {
        "title": "Bonfires",
        "type": "album",
        "url": "https://orbit17.bandcamp.com/album/bonfires"
      }
    ]
  },
  {
    "name": "Long Deer",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://longdeer.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0037215591_10.jpg",
    "bio": "Somewhere in the woods of the Pacific North West. They are compelled to play 1000 shows. FoLlOw",
    "submittedGenre": "Rock",
    "tags": [
      "Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://longdeer.bandcamp.com/"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/theelongdeer"
      },
      {
        "label": "YouTube",
        "url": "https://youtube.com/@longestdeer?si=vZGqnr7jMwGxJ3Gc"
      }
    ],
    "releases": [
      {
        "title": "Long Deer Radio",
        "type": "album",
        "url": "https://longdeer.bandcamp.com/album/long-deer-radio"
      },
      {
        "title": "Compulsive Thoughts",
        "type": "album",
        "url": "https://longdeer.bandcamp.com/album/compulsive-thoughts"
      },
      {
        "title": "Road Head",
        "type": "track",
        "url": "https://longdeer.bandcamp.com/track/road-head"
      },
      {
        "title": "I Bleed You",
        "type": "track",
        "url": "https://longdeer.bandcamp.com/track/i-bleed-you"
      },
      {
        "title": "Be Careful With Deuce",
        "type": "album",
        "url": "https://longdeer.bandcamp.com/album/be-careful-with-deuce"
      },
      {
        "title": "Shadow Man",
        "type": "track",
        "url": "https://longdeer.bandcamp.com/track/shadow-man"
      }
    ]
  },
  {
    "name": "blond-noise",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://blond-noise.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0046732425_10.jpg",
    "bio": "blond-noise is a singer-songwriter turned sound artist and producer creating experimental electronic and alternative music in Portland, Oregon. Their work blends voice, instrumentation, field recordings, and sound design into immersive, textural compositions, often accompanied by their own multimedia visual art. ... more",
    "submittedGenre": "Experimental",
    "tags": [
      "Experimental"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://blond-noise.bandcamp.com/"
      },
      {
        "label": "blond-noise.com",
        "url": "http://blond-noise.com"
      },
      {
        "label": "phenomenalcage.substack.com",
        "url": "https://phenomenalcage.substack.com"
      },
      {
        "label": "YouTube",
        "url": "https://www.youtube.com/@blond-noise"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/blond_noise/"
      }
    ],
    "releases": [
      {
        "title": "as well as I can be / right now in Portland, Oregon",
        "type": "album",
        "url": "https://blond-noise.bandcamp.com/album/as-well-as-i-can-be-right-now-in-portland-oregon"
      },
      {
        "title": "home",
        "type": "track",
        "url": "https://blond-noise.bandcamp.com/track/home"
      }
    ]
  },
  {
    "name": "Frontier Medicine",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://hearfrontiermedicine.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a3435300719_10.jpg",
    "bio": "Frontier Medicine are a music recording duo based in Portland, Oregon formed by Jackson Conrad and Jetamio Kennedy. Frontier Medicine’s sound represents a fresh interpretation of nostalgia, with elements of folk, soul, grunge, Americana, and progressive rock. Drawing from a multitude of influences, their sound is best described simply as “rock and roll.” ... more",
    "submittedGenre": "Rock",
    "tags": [
      "Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://hearfrontiermedicine.bandcamp.com/"
      },
      {
        "label": "hearfrontiermedicine.com",
        "url": "http://hearfrontiermedicine.com"
      }
    ],
    "releases": [
      {
        "title": "Frontier Medicine",
        "type": "album",
        "url": "https://hearfrontiermedicine.bandcamp.com/album/frontier-medicine/"
      }
    ]
  },
  {
    "name": "Essie and The Hum",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://essieandthehum.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0042997881_10.jpg",
    "bio": "Essie and The Hum craft ethereal indie-folk rock shaped by the magic of live performance. Based in Portland, OR, their sound drifts from intimate, slow-burn ballads to full-throttle rock moments, pulling listeners into a wormhole they won’t want to leave. ... more",
    "submittedGenre": "Indie Folk",
    "tags": [
      "Indie Folk"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://essieandthehum.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Unrequited",
        "type": "track",
        "url": "https://essieandthehum.bandcamp.com/track/unrequited"
      },
      {
        "title": "Dead To Me",
        "type": "track",
        "url": "https://essieandthehum.bandcamp.com/track/dead-to-me"
      },
      {
        "title": "Live at Clay St. Studios",
        "type": "album",
        "url": "https://essieandthehum.bandcamp.com/album/live-at-clay-st-studios"
      }
    ]
  },
  {
    "name": "An Invisible Jet",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://aninvisiblejet.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0039684643_10.jpg",
    "bio": "An Invisible Jet is a Portland, OR music project started by Matt Blum in 2020. An Invisible Jet focuses on guitar-driven music deriving its influences from 90's indie rock, metal, post-punk, and prog. Their signature sound typically involves an intricate guitar-riff at the heart of the song, with shifting dynamics that lead the listener down a rabbit hole (or k hole). ... more",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://aninvisiblejet.bandcamp.com/"
      },
      {
        "label": "allmylinks.com",
        "url": "https://allmylinks.com/invisiblejet"
      }
    ],
    "releases": [
      {
        "title": "Welcome to the Warzone",
        "type": "album",
        "url": "https://aninvisiblejet.bandcamp.com/album/welcome-to-the-warzone"
      },
      {
        "title": "The Gulf of Mexico",
        "type": "track",
        "url": "https://aninvisiblejet.bandcamp.com/track/the-gulf-of-mexico"
      },
      {
        "title": "The Bottom of a Knife",
        "type": "track",
        "url": "https://aninvisiblejet.bandcamp.com/track/the-bottom-of-a-knife"
      },
      {
        "title": "4 am at the country club",
        "type": "album",
        "url": "https://aninvisiblejet.bandcamp.com/album/4-am-at-the-country-club"
      },
      {
        "title": "An Invisible Album for My Invisible Friends",
        "type": "album",
        "url": "https://aninvisiblejet.bandcamp.com/album/an-invisible-album-for-my-invisible-friends"
      }
    ]
  },
  {
    "name": "Shaylee",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://shayleeband.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a1703974311_10.jpg",
    "bio": "continued at ellemadisonarcher.bandcamp.com",
    "submittedGenre": "Post-Rock",
    "tags": [
      "Post-Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://shayleeband.bandcamp.com/"
      },
      {
        "label": "Instagram",
        "url": "http://instagram.com/shayleeband"
      },
      {
        "label": "Facebook",
        "url": "http://facebook.com/shayleeband"
      }
    ],
    "releases": [
      {
        "title": "A Song A Week",
        "type": "album",
        "url": "https://shayleeband.bandcamp.com/album/a-song-a-week/"
      }
    ]
  },
  {
    "name": "uncannyvalleygirlspdx",
    "location": "",
    "bandcampUrl": "https://uncannyvalleygirlspdx.bandcamp.com/",
    "image": "",
    "bio": "",
    "submittedGenre": "Punk",
    "tags": [
      "Punk"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://uncannyvalleygirlspdx.bandcamp.com/"
      }
    ],
    "releases": []
  },
  {
    "name": "GVTH DVDDY",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://gvthdvddy.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a3825052764_10.jpg",
    "bio": "K.Robinson J. Endicott GVTHDVDDY.com",
    "submittedGenre": "Alternative",
    "tags": [
      "Alternative"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://gvthdvddy.bandcamp.com/"
      },
      {
        "label": "gvthdvddy.com",
        "url": "http://gvthdvddy.com"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/gvth_dvddy"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/MOCKHEAVEN/"
      }
    ],
    "releases": [
      {
        "title": "GVDV",
        "type": "album",
        "url": "https://gvthdvddy.bandcamp.com/album/gvdv/"
      }
    ]
  },
  {
    "name": "Candy Cigarettes",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://candycigsmusic.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0041258213_10.jpg",
    "bio": "Lane Mueller.",
    "submittedGenre": "Indie Pop",
    "tags": [
      "Indie Pop"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://candycigsmusic.bandcamp.com/"
      },
      {
        "label": "CandyCigs.com",
        "url": "http://CandyCigs.com"
      },
      {
        "label": "Facebook",
        "url": "http://facebook.com/candycigs"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/candy_cigs/"
      }
    ],
    "releases": [
      {
        "title": "Horse Lungs",
        "type": "album",
        "url": "https://candycigsmusic.bandcamp.com/album/horse-lungs"
      },
      {
        "title": "Candy Cigarettes",
        "type": "album",
        "url": "https://candycigsmusic.bandcamp.com/album/candy-cigarettes"
      },
      {
        "title": "Stockholm",
        "type": "track",
        "url": "https://candycigsmusic.bandcamp.com/track/stockholm"
      }
    ]
  },
  {
    "name": "The Waysides",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://thewaysidesmusic.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0038268184_10.jpg",
    "bio": "The Waysides write visceral, jangle guitar-infused indie rock that blends lush dream-pop vocals with the raw spirit and DIY ethos of punk. Their sophomore album, Elsewhere, explores the journey through loss and grief, delivering a poignant mix of sorrow, acceptance, and hope, all wrapped in their evocative and electrifying sound. ... more",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://thewaysidesmusic.bandcamp.com/"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/itsthewaysides"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/the.waysides/"
      }
    ],
    "releases": [
      {
        "title": "Talking to Strangers",
        "type": "album",
        "url": "https://thewaysidesmusic.bandcamp.com/album/talking-to-strangers"
      },
      {
        "title": "The Witch (Alternate Version)",
        "type": "track",
        "url": "https://thewaysidesmusic.bandcamp.com/track/the-witch-alternate-version"
      },
      {
        "title": "The Witch",
        "type": "track",
        "url": "https://thewaysidesmusic.bandcamp.com/track/the-witch"
      },
      {
        "title": "Only Light",
        "type": "track",
        "url": "https://thewaysidesmusic.bandcamp.com/track/only-light"
      },
      {
        "title": "Elsewhere",
        "type": "album",
        "url": "https://thewaysidesmusic.bandcamp.com/album/elsewhere"
      },
      {
        "title": "Golden One",
        "type": "track",
        "url": "https://thewaysidesmusic.bandcamp.com/track/golden-one"
      }
    ]
  },
  {
    "name": "Bonus Room",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://bonusroomband.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0035689173_10.jpg",
    "bio": "Postpunk-ish band from Portland, Oregon. \"Live from Fortress Galaxy\" EP coming soon. BEN-CHRIS-DERRIN-ERIK-WES",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://bonusroomband.bandcamp.com/"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/bonusroom_band/"
      }
    ],
    "releases": [
      {
        "title": "Blessed Be",
        "type": "track",
        "url": "https://bonusroomband.bandcamp.com/track/blessed-be"
      },
      {
        "title": "Riot Gear",
        "type": "album",
        "url": "https://bonusroomband.bandcamp.com/album/riot-gear"
      },
      {
        "title": "Use 2",
        "type": "track",
        "url": "https://bonusroomband.bandcamp.com/track/use-2"
      },
      {
        "title": "Phoenix",
        "type": "track",
        "url": "https://bonusroomband.bandcamp.com/track/phoenix"
      },
      {
        "title": "Trouble (Uh-Oh)",
        "type": "track",
        "url": "https://bonusroomband.bandcamp.com/track/trouble-uh-oh"
      }
    ]
  },
  {
    "name": "time theft",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://timetheft.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0045548057_10.jpg",
    "bio": "Medium-Soft rock band from Portland, Oregon.",
    "submittedGenre": "Rock",
    "tags": [
      "Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://timetheft.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Quiet Vacation",
        "type": "album",
        "url": "https://timetheft.bandcamp.com/album/quiet-vacation"
      },
      {
        "title": "Past Couple Years",
        "type": "album",
        "url": "https://timetheft.bandcamp.com/album/past-couple-years"
      },
      {
        "title": "Live At Kelly's",
        "type": "album",
        "url": "https://timetheft.bandcamp.com/album/live-at-kellys"
      },
      {
        "title": "Benny",
        "type": "track",
        "url": "https://timetheft.bandcamp.com/track/benny"
      },
      {
        "title": "Ponyboy",
        "type": "track",
        "url": "https://timetheft.bandcamp.com/track/ponyboy"
      }
    ]
  },
  {
    "name": "Killmer",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://killmer.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0035077765_10.jpg",
    "bio": "Killmer is a 3-piece rock band that packages the intensity of punk rock, the soul of blues, and the loud riffs of rock & roll into their unique sound. With dual lead vocalists, they create rich harmonies over energetic rhythmic grooves. For fans of White Denim, Ty Segall, King Gizzard and the Lizard Wizard, and Wand. ... more",
    "submittedGenre": "Psych / Psychedelic",
    "tags": [
      "Psych / Psychedelic"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://killmer.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Scratch the Itch",
        "type": "track",
        "url": "https://killmer.bandcamp.com/track/scratch-the-itch"
      },
      {
        "title": "primo!",
        "type": "album",
        "url": "https://killmer.bandcamp.com/album/primo"
      },
      {
        "title": "Permafrown",
        "type": "track",
        "url": "https://killmer.bandcamp.com/track/permafrown-2"
      },
      {
        "title": "VHS",
        "type": "track",
        "url": "https://killmer.bandcamp.com/track/vhs"
      },
      {
        "title": "Lost and Profound",
        "type": "album",
        "url": "https://killmer.bandcamp.com/album/lost-and-profound"
      },
      {
        "title": "Permafrown (Demo)",
        "type": "track",
        "url": "https://killmer.bandcamp.com/track/permafrown-demo"
      }
    ]
  },
  {
    "name": "Rediviva",
    "location": "Boise, Idaho",
    "bandcampUrl": "https://rediviva.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0037866774_10.jpg",
    "bio": "Rediviva is a Boise-Idaho based power trio. Blending heavy indie rock with shoegaze textures and melodic ballads of the 90s and early 00s. Rediviva’s sound is raw, immersive, and emotionally charged. Members: Adam Nigel Gates - Guitar/vocals Matthew Perkins - Bass/backing vocals Andrew Davis - Drums ... more",
    "submittedGenre": "Rock",
    "tags": [
      "Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://rediviva.bandcamp.com/"
      },
      {
        "label": "linktr.ee",
        "url": "https://linktr.ee/Rediviva"
      }
    ],
    "releases": [
      {
        "title": "8595",
        "type": "track",
        "url": "https://rediviva.bandcamp.com/track/8595"
      },
      {
        "title": "Kármán gait",
        "type": "track",
        "url": "https://rediviva.bandcamp.com/track/k-rm-n-gait-2"
      },
      {
        "title": "Demo Sessions",
        "type": "album",
        "url": "https://rediviva.bandcamp.com/album/demo-sessions"
      }
    ]
  },
  {
    "name": "Payette",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://payette.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0036998915_10.jpg",
    "bio": "",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://payette.bandcamp.com/"
      },
      {
        "label": "Instagram",
        "url": "http://instagram.com/payetteband"
      }
    ],
    "releases": [
      {
        "title": "Teal",
        "type": "album",
        "url": "https://payette.bandcamp.com/album/teal"
      },
      {
        "title": "Lighthouse (2023 Version)",
        "type": "track",
        "url": "https://payette.bandcamp.com/track/lighthouse-2023-version"
      },
      {
        "title": "Rearranging",
        "type": "track",
        "url": "https://payette.bandcamp.com/track/rearranging"
      },
      {
        "title": "Critters",
        "type": "album",
        "url": "https://payette.bandcamp.com/album/critters"
      },
      {
        "title": "Old Dogs",
        "type": "track",
        "url": "https://payette.bandcamp.com/track/old-dogs"
      },
      {
        "title": "Big Slothy (feat. Tristtan)",
        "type": "track",
        "url": "https://payette.bandcamp.com/track/big-slothy-feat-tristtan-2"
      }
    ]
  },
  {
    "name": "stepskipper",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://stepskipper.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0042314687_10.jpg",
    "bio": "Math rock band from Portland, OR",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://stepskipper.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Lex",
        "type": "track",
        "url": "https://stepskipper.bandcamp.com/track/lex"
      },
      {
        "title": "Hot Surfaces",
        "type": "album",
        "url": "https://stepskipper.bandcamp.com/album/hot-surfaces"
      },
      {
        "title": "On the Rocks",
        "type": "track",
        "url": "https://stepskipper.bandcamp.com/track/on-the-rocks"
      },
      {
        "title": "Brick Brubin",
        "type": "track",
        "url": "https://stepskipper.bandcamp.com/track/brick-brubin"
      }
    ]
  },
  {
    "name": "Cory Strop Music",
    "location": "Boise, Idaho",
    "bandcampUrl": "https://corystrop.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0030194634_10.jpg",
    "bio": "GOOD DUDE WITH GOOD SONGS CREATING A GOOD WORLD AND DOING GOOD DEEDS FOR THE GOOD OF HUMANITY AND GOOD TIMES",
    "submittedGenre": "Singer-songwriter",
    "tags": [
      "Singer-songwriter"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://corystrop.bandcamp.com/"
      },
      {
        "label": "corystrop.com",
        "url": "http://www.corystrop.com"
      }
    ],
    "releases": [
      {
        "title": "Everyday Kids Songs Cory Strop (Kids)",
        "type": "album",
        "url": "https://corystrop.bandcamp.com/album/everyday-kids-songs"
      },
      {
        "title": "Skeleton Lakehouse Skeleton Lakehouse",
        "type": "album",
        "url": "https://corystrop.bandcamp.com/album/skeleton-lakehouse"
      },
      {
        "title": "The Future Team R.A.D.",
        "type": "album",
        "url": "https://corystrop.bandcamp.com/album/the-future"
      },
      {
        "title": "R.A.D. Mix '99 Team R.A.D.",
        "type": "album",
        "url": "https://corystrop.bandcamp.com/album/r-a-d-mix-99"
      }
    ]
  },
  {
    "name": "Sanity Please",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://sanityplease.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0048980268_10.jpg",
    "bio": "Roland T. Wingwood (Guitars/Vocals) River Hollis (Bass/Vocals) Gavin Sauls (Drums)",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://sanityplease.bandcamp.com/"
      },
      {
        "label": "Instagram",
        "url": "http://instagram.com/sanitypleaseband"
      }
    ],
    "releases": [
      {
        "title": "Depression Aphrodisiac",
        "type": "album",
        "url": "https://sanityplease.bandcamp.com/album/depression-aphrodisiac"
      },
      {
        "title": "Mind Changer",
        "type": "album",
        "url": "https://sanityplease.bandcamp.com/album/mind-changer"
      },
      {
        "title": "Young Professionals",
        "type": "album",
        "url": "https://sanityplease.bandcamp.com/album/young-professionals"
      },
      {
        "title": "Travel Girl",
        "type": "album",
        "url": "https://sanityplease.bandcamp.com/album/travel-girl"
      }
    ]
  },
  {
    "name": "meredith smith",
    "location": "Seattle, Washington",
    "bandcampUrl": "https://meredithsmith.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0048974393_10.jpg",
    "bio": "Seattle-based twee helmed by Meredith Smith. Full band shows in PNW. See also Twilight Diners.",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://meredithsmith.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Meredith Smith (Live from the Sunset Tavern) Meredith Smith",
        "type": "album",
        "url": "https://meredithsmith.bandcamp.com/album/meredith-smith-live-from-the-sunset-tavern"
      },
      {
        "title": "More Than a Dream (Single) Meredith Smith",
        "type": "album",
        "url": "https://meredithsmith.bandcamp.com/album/more-than-a-dream-single"
      },
      {
        "title": "More than a Dream (Full EP) Meredith Smith",
        "type": "album",
        "url": "https://meredithsmith.bandcamp.com/album/more-than-a-dream-full-ep-2"
      },
      {
        "title": "Sirens (Single) Meredith Smith",
        "type": "album",
        "url": "https://meredithsmith.bandcamp.com/album/sirens-single"
      },
      {
        "title": "Covers vol 2 Meredith Smith",
        "type": "album",
        "url": "https://meredithsmith.bandcamp.com/album/covers-vol-2"
      },
      {
        "title": "Covers vol 1 Meredith Smith",
        "type": "album",
        "url": "https://meredithsmith.bandcamp.com/album/covers-vol-1"
      }
    ]
  },
  {
    "name": "Dan Lurie",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://danlurie.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a0140126053_10.jpg",
    "bio": "Memory-soaked indie/folk/pop from Portland, OR.",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://danlurie.bandcamp.com/"
      },
      {
        "label": "Instagram",
        "url": "https://instagram.com/danluriemusic/"
      },
      {
        "label": "linktr.ee",
        "url": "https://linktr.ee/danluriemusic"
      },
      {
        "label": "danluriemusic.com",
        "url": "http://www.danluriemusic.com/"
      }
    ],
    "releases": [
      {
        "title": "Syndicated Sitcoms",
        "type": "album",
        "url": "https://danlurie.bandcamp.com/album/syndicated-sitcoms/"
      }
    ]
  },
  {
    "name": "Salo Panto",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://salopanto.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0031984347_10.jpg",
    "bio": "Merch from Salo Panto",
    "submittedGenre": "Rock",
    "tags": [
      "Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://salopanto.bandcamp.com/"
      },
      {
        "label": "salopanto.com",
        "url": "http://salopanto.com"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/salo__panto"
      },
      {
        "label": "YouTube",
        "url": "https://www.youtube.com/@salopantomusic"
      }
    ],
    "releases": []
  },
  {
    "name": "Thoughtbox",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://thoughtbox.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a1119507309_10.jpg",
    "bio": "~ PNW Alternative ~",
    "submittedGenre": "Alternative",
    "tags": [
      "Alternative"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://thoughtbox.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "you incomplete me",
        "type": "album",
        "url": "https://thoughtbox.bandcamp.com/album/you-incomplete-me/"
      }
    ]
  },
  {
    "name": "ghosthouseaudio",
    "location": "",
    "bandcampUrl": "https://ghosthouseaudio.bandcamp.com/",
    "image": "",
    "bio": "",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://ghosthouseaudio.bandcamp.com/"
      }
    ],
    "releases": []
  },
  {
    "name": "st. davis",
    "location": "Vancouver, British Columbia",
    "bandcampUrl": "https://stdavismusic.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a0108270404_10.jpg",
    "bio": "conversions in three minutes or less",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://stdavismusic.bandcamp.com/"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/stdavis_/"
      }
    ],
    "releases": [
      {
        "title": "poverty of thought EP",
        "type": "album",
        "url": "https://stdavismusic.bandcamp.com/album/poverty-of-thought-ep/"
      }
    ]
  },
  {
    "name": "mothershout",
    "location": "Vancouver, British Columbia",
    "bandcampUrl": "https://mothershout.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0049360224_10.jpg",
    "bio": "mothershout is based in Vancouver, Canada. I operate a machine called music but am never sure what will come out. Everything is done for fun, and it's a bonus if you like it. Let me know if you do!",
    "submittedGenre": "Pop",
    "tags": [
      "Pop"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://mothershout.bandcamp.com/"
      },
      {
        "label": "mothershout.substack.com",
        "url": "http://mothershout.substack.com"
      }
    ],
    "releases": [
      {
        "title": "Tiny Little Sun",
        "type": "track",
        "url": "https://mothershout.bandcamp.com/track/tiny-little-sun"
      },
      {
        "title": "The Storyteller's Son",
        "type": "track",
        "url": "https://mothershout.bandcamp.com/track/the-storytellers-son"
      },
      {
        "title": "Tigers In The Dark",
        "type": "track",
        "url": "https://mothershout.bandcamp.com/track/tigers-in-the-dark"
      },
      {
        "title": "Sunbecoming",
        "type": "track",
        "url": "https://mothershout.bandcamp.com/track/sunbecoming"
      },
      {
        "title": "So It Goes",
        "type": "track",
        "url": "https://mothershout.bandcamp.com/track/so-it-goes"
      },
      {
        "title": "How It Be",
        "type": "track",
        "url": "https://mothershout.bandcamp.com/track/how-it-be"
      }
    ]
  },
  {
    "name": "Seaplane",
    "location": "Vancouver, British Columbia",
    "bandcampUrl": "https://seaplaneband.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a1216650339_10.jpg",
    "bio": "5 track album",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://seaplaneband.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Zero Years",
        "type": "album",
        "url": "https://seaplaneband.bandcamp.com/album/zero-years/"
      }
    ]
  },
  {
    "name": "Rutland Bureau Of International Affairs",
    "location": "Vancouver, British Columbia",
    "bandcampUrl": "https://rutlandbureauofinternationalaffairs.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0044435722_10.jpg",
    "bio": "solo emo project from vancouver bc, who cares about rutland.",
    "submittedGenre": "Emo",
    "tags": [
      "Emo"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://rutlandbureauofinternationalaffairs.bandcamp.com/"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/rutlandbureau.emo/"
      },
      {
        "label": "open.spotify.com",
        "url": "https://open.spotify.com/artist/3DeXIw076Mph2C0QYKamHJ?si=_zbMv7FWS_6a6TkUKShe-w"
      },
      {
        "label": "music.apple.com",
        "url": "https://music.apple.com/us/artist/rutland-bureau-of-international-affairs/1894752536"
      },
      {
        "label": "SoundCloud",
        "url": "https://soundcloud.com/rboia"
      }
    ],
    "releases": [
      {
        "title": "Pushing Mongo",
        "type": "track",
        "url": "https://rutlandbureauofinternationalaffairs.bandcamp.com/track/pushing-mongo"
      },
      {
        "title": "ghost man on third by taking back sunday",
        "type": "track",
        "url": "https://rutlandbureauofinternationalaffairs.bandcamp.com/track/ghost-man-on-third-by-taking-back-sunday"
      },
      {
        "title": "Ahead Of It's Time For Being Stuck In The Past",
        "type": "album",
        "url": "https://rutlandbureauofinternationalaffairs.bandcamp.com/album/ahead-of-its-time-for-being-stuck-in-the-past"
      },
      {
        "title": "You're Obsessed With Vacations Gone Wrong",
        "type": "track",
        "url": "https://rutlandbureauofinternationalaffairs.bandcamp.com/track/youre-obsessed-with-vacations-gone-wrong"
      }
    ]
  },
  {
    "name": "Sara Carbone",
    "location": "Vancouver, British Columbia",
    "bandcampUrl": "https://saracarbonemusic.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a3736028086_10.jpg",
    "bio": "hi thanks for being here",
    "submittedGenre": "Indie Folk",
    "tags": [
      "Indie Folk"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://saracarbonemusic.bandcamp.com/"
      },
      {
        "label": "linktr.ee",
        "url": "https://linktr.ee/saracarbonemusic"
      }
    ],
    "releases": [
      {
        "title": "Intimate",
        "type": "track",
        "url": "https://saracarbonemusic.bandcamp.com/track/intimate/"
      }
    ]
  },
  {
    "name": "Lakefield",
    "location": "Vancouver",
    "bandcampUrl": "https://lakefield.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a2217938653_10.jpg",
    "bio": "6 track album",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://lakefield.bandcamp.com/"
      },
      {
        "label": "lakefieldmusic.com",
        "url": "http://lakefieldmusic.com"
      },
      {
        "label": "Twitter",
        "url": "http://twitter.com/lakefieldmusic"
      },
      {
        "label": "Facebook",
        "url": "http://facebook.com/lakefield"
      },
      {
        "label": "SoundCloud",
        "url": "http://soundcloud.com/lakefield"
      }
    ],
    "releases": [
      {
        "title": "Swan Songs",
        "type": "album",
        "url": "https://lakefield.bandcamp.com/album/swan-songs/"
      }
    ]
  },
  {
    "name": "Still Depths",
    "location": "Vancouver, British Columbia",
    "bandcampUrl": "https://stilldepths.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a0661500732_10.jpg",
    "bio": "Still Depths is a Vancouver-based trio formed in Calgary in 2019, crafting a volatile blend of noise rock, post-punk, math rock, and experimental electronics.",
    "submittedGenre": "Experimental",
    "tags": [
      "Experimental"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://stilldepths.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Alike and Unlike",
        "type": "album",
        "url": "https://stilldepths.bandcamp.com/album/alike-and-unlike/"
      }
    ]
  },
  {
    "name": "the pleasant uprising",
    "location": "Puerto Vallarta, Mexico",
    "bandcampUrl": "https://thepleasantuprising.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0043281780_10.jpg",
    "bio": "fomented in the shadow of empire, fighting out of Puerto Vallarta, having a damn good time doing it. punk rock jazz band delivering angry surf disco through a classically trained soul chanteuse and a bellowing lunatic. party-ready solarfunk militia or something. ningun ser humano es ilegal. all power to The People. ... more",
    "submittedGenre": "Hip-hop / Rap",
    "tags": [
      "Hip-hop / Rap"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://thepleasantuprising.bandcamp.com/"
      }
    ],
    "releases": []
  },
  {
    "name": "Assistant Manager",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://asstmngr.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a0528294904_10.jpg",
    "bio": "asstmngr.ampwall.com",
    "submittedGenre": "Other",
    "tags": [
      "Other"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://asstmngr.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "\"Music\"",
        "type": "album",
        "url": "https://asstmngr.bandcamp.com/album/music/"
      }
    ]
  },
  {
    "name": "Bad Dads",
    "location": "Eastsound, Washington",
    "bandcampUrl": "https://baddadsonorcas.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0021285608_10.jpg",
    "bio": "Three dads with six kids on Orcas Island all in need of an attitude adjustment.",
    "submittedGenre": "Punk",
    "tags": [
      "Punk"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://baddadsonorcas.bandcamp.com/"
      },
      {
        "label": "YouTube",
        "url": "https://www.youtube.com/channel/UChQRj7ucUtVhH2_iXVPA5KQ?view_as=subscriber"
      }
    ],
    "releases": [
      {
        "title": "Sometimes I Just Say things",
        "type": "album",
        "url": "https://baddadsonorcas.bandcamp.com/album/sometimes-i-just-say-things"
      },
      {
        "title": "Disappointing Manifestos",
        "type": "album",
        "url": "https://baddadsonorcas.bandcamp.com/album/disappointing-manifestos"
      },
      {
        "title": "Dead Beats",
        "type": "album",
        "url": "https://baddadsonorcas.bandcamp.com/album/dead-beats"
      },
      {
        "title": "Bad Dads S/t",
        "type": "album",
        "url": "https://baddadsonorcas.bandcamp.com/album/bad-dads-s-t"
      }
    ]
  },
  {
    "name": "Venus Moons",
    "location": "Seattle, Washington",
    "bandcampUrl": "https://venusmoons.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0045555738_10.jpg",
    "bio": "Venus Moons is a Circassian singer-songwriter based in Seattle, WA. Blending folk influences with cinematic pop and alternative rock, inspired by heritage and personal experiences, her songs explore identity, nostalgia, resilience, motherhood, and the emotional complexity of everyday life. ... more",
    "submittedGenre": "Other",
    "tags": [
      "Other"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://venusmoons.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Prayer",
        "type": "track",
        "url": "https://venusmoons.bandcamp.com/track/prayer"
      },
      {
        "title": "Moms Want to Have Fun",
        "type": "track",
        "url": "https://venusmoons.bandcamp.com/track/moms-want-to-have-fun"
      },
      {
        "title": "You are my Sunshine",
        "type": "track",
        "url": "https://venusmoons.bandcamp.com/track/you-are-my-sunshine"
      },
      {
        "title": "Mother",
        "type": "track",
        "url": "https://venusmoons.bandcamp.com/track/mother"
      },
      {
        "title": "Cheer Up",
        "type": "track",
        "url": "https://venusmoons.bandcamp.com/track/cheer-up"
      }
    ]
  },
  {
    "name": "Parker Johnson",
    "location": "Anchorage, Alaska",
    "bandcampUrl": "https://parkerjohnson1.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a1952915335_10.jpg",
    "bio": "Alaskan",
    "submittedGenre": "Indie Folk",
    "tags": [
      "Indie Folk"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://parkerjohnson1.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Northern Hope",
        "type": "album",
        "url": "https://parkerjohnson1.bandcamp.com/album/northern-hope/"
      }
    ]
  },
  {
    "name": "Relmon",
    "location": "Vancouver, Washington",
    "bandcampUrl": "https://relmon.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a1107261265_10.jpg",
    "bio": "Relmon, the artist name of Talyn, is an independent artist and producer from Vancouver, Washington. Blending emo and melodic rap with dark, atmospheric production, Relmon creates vulnerable music centered around depression, identity, loss, and self-discovery. Inspired by artists like Juice WRLD, Lil Peep, XXXTENTACION, and Trippie Redd, he builds immersive worlds through his music. ... more",
    "submittedGenre": "Hip-hop / Rap",
    "tags": [
      "Hip-hop / Rap"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://relmon.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "where have you been?",
        "type": "album",
        "url": "https://relmon.bandcamp.com/album/where-have-you-been/"
      }
    ]
  },
  {
    "name": "Mop Hilda",
    "location": "North Bend, Washington",
    "bandcampUrl": "https://mophilda.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a0954102911_10.jpg",
    "bio": "Mop Hilda is Aaron, James, Josh and Lisa. We’ve been friends since Kindergarten. Our debut album, In Your Space, explores nostalgia, memory, and conflict. It examines the inherent tension between the past and present and the complexity of relationships. ... more",
    "submittedGenre": "New Wave / Synthpop",
    "tags": [
      "New Wave / Synthpop"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://mophilda.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "In Your Space",
        "type": "album",
        "url": "https://mophilda.bandcamp.com/album/in-your-space/"
      }
    ]
  },
  {
    "name": "Dying",
    "location": "Kuopio, Finland",
    "bandcampUrl": "https://dyingkpo.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0046659886_10.jpg",
    "bio": "NYHC-style music from Finland. Sami Taskinen: Vocals, Drums Eetu Ihalainen: Guitars, Bass Stay Real, Stay HARDCORE",
    "submittedGenre": "Hardcore",
    "tags": [
      "Hardcore"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://dyingkpo.bandcamp.com/"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/Dyingkpo/"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/dyingband/"
      },
      {
        "label": "YouTube",
        "url": "https://www.youtube.com/@Dyingbandofficial"
      }
    ],
    "releases": [
      {
        "title": "The House Always Wins",
        "type": "album",
        "url": "https://dyingkpo.bandcamp.com/album/the-house-always-wins"
      },
      {
        "title": "One Chance",
        "type": "track",
        "url": "https://dyingkpo.bandcamp.com/track/one-chance"
      }
    ]
  },
  {
    "name": "Lizzy Rose",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://lizzyrose.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0041998563_10.jpg",
    "bio": "Dreamy, genre-blurring songs rooted in classical voice, raw emotion, and lo-fi storytelling. Singer, composer, multi-instrumentalist.",
    "submittedGenre": "Indie Folk",
    "tags": [
      "Indie Folk"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://lizzyrose.bandcamp.com/"
      },
      {
        "label": "lizzyrosemusic.com",
        "url": "https://www.lizzyrosemusic.com"
      }
    ],
    "releases": [
      {
        "title": "Faultlines",
        "type": "album",
        "url": "https://lizzyrose.bandcamp.com/album/faultlines"
      },
      {
        "title": "Crocodile Tears",
        "type": "album",
        "url": "https://lizzyrose.bandcamp.com/album/crocodile-tears"
      },
      {
        "title": "Self Titled",
        "type": "album",
        "url": "https://lizzyrose.bandcamp.com/album/self-titled"
      },
      {
        "title": "I Fall to Pieces",
        "type": "track",
        "url": "https://lizzyrose.bandcamp.com/track/i-fall-to-pieces"
      },
      {
        "title": "Sally's Song - The Nightmare Before Christmas Danny Elfman",
        "type": "track",
        "url": "https://lizzyrose.bandcamp.com/track/sallys-song-the-nightmare-before-christmas"
      },
      {
        "title": "Whatever It Is",
        "type": "album",
        "url": "https://lizzyrose.bandcamp.com/album/whatever-it-is"
      }
    ]
  },
  {
    "name": "Glēm",
    "location": "Winthrop, Washington",
    "bandcampUrl": "https://glemmusic.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a3950570194_10.jpg",
    "bio": "Neil Gynther's solo pop project containing themes of nature and personal experience.",
    "submittedGenre": "Alternative",
    "tags": [
      "Alternative"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://glemmusic.bandcamp.com/"
      },
      {
        "label": "YouTube",
        "url": "https://www.youtube.com/watch?v=shthpGY9lyc"
      }
    ],
    "releases": [
      {
        "title": "Glēm",
        "type": "album",
        "url": "https://glemmusic.bandcamp.com/album/gl-m/"
      }
    ]
  },
  {
    "name": "oren and chelsea",
    "location": "Vancouver, British Columbia",
    "bandcampUrl": "https://orenandchelsea.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0047070903_10.jpg",
    "bio": "",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://orenandchelsea.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "That's Enough",
        "type": "track",
        "url": "https://orenandchelsea.bandcamp.com/track/thats-enough"
      },
      {
        "title": "Vibe on Forever",
        "type": "track",
        "url": "https://orenandchelsea.bandcamp.com/track/vibe-on-forever"
      }
    ]
  },
  {
    "name": "maybridgesburn",
    "location": "",
    "bandcampUrl": "https://maybridgesburn.bandcamp.com/",
    "image": "",
    "bio": "",
    "submittedGenre": "Alternative",
    "tags": [
      "Alternative"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://maybridgesburn.bandcamp.com/"
      }
    ],
    "releases": []
  },
  {
    "name": "Evangelos Lascos",
    "location": "Seattle, Washington",
    "bandcampUrl": "https://evangeloslascos.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0047023674_10.jpg",
    "bio": "",
    "submittedGenre": "Alternative",
    "tags": [
      "Alternative"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://evangeloslascos.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Bloodhound",
        "type": "track",
        "url": "https://evangeloslascos.bandcamp.com/track/bloodhound"
      },
      {
        "title": "Provo",
        "type": "track",
        "url": "https://evangeloslascos.bandcamp.com/track/provo"
      },
      {
        "title": "Ten Days",
        "type": "track",
        "url": "https://evangeloslascos.bandcamp.com/track/ten-days"
      },
      {
        "title": "onetakes & incompletes from san francisco",
        "type": "album",
        "url": "https://evangeloslascos.bandcamp.com/album/onetakes-incompletes-from-san-francisco"
      },
      {
        "title": "College Songs",
        "type": "album",
        "url": "https://evangeloslascos.bandcamp.com/album/college-songs"
      }
    ]
  },
  {
    "name": "Kenzy Peach",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://kenzypeach.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0046566777_10.jpg",
    "bio": "Beloved by unsettling women, silly billies, and not all men, Kenzy Peach makes earnest, campy folk-pop in Portland, Oregon. She is doing her best to keep it weird.",
    "submittedGenre": "Country / Alt-Country",
    "tags": [
      "Country / Alt-Country"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://kenzypeach.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "The 77",
        "type": "track",
        "url": "https://kenzypeach.bandcamp.com/track/the-77"
      },
      {
        "title": "The Lesson",
        "type": "track",
        "url": "https://kenzypeach.bandcamp.com/track/the-lesson"
      },
      {
        "title": "Super Psycho Crazy",
        "type": "track",
        "url": "https://kenzypeach.bandcamp.com/track/super-psycho-crazy"
      },
      {
        "title": "I Think I Get it Now",
        "type": "track",
        "url": "https://kenzypeach.bandcamp.com/track/i-think-i-get-it-now"
      },
      {
        "title": "Bric a Brac Baby",
        "type": "album",
        "url": "https://kenzypeach.bandcamp.com/album/bric-a-brac-baby"
      },
      {
        "title": "She Would",
        "type": "track",
        "url": "https://kenzypeach.bandcamp.com/track/she-would"
      }
    ]
  },
  {
    "name": "Coworkers!",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://coworkerspdx.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0043649657_10.jpg",
    "bio": "Portland-based singer-songwriter folk-pop duo. These two coworkers-turned-lovers pour their hearts out through deeply honest lyrics and captivating harmonies.",
    "submittedGenre": "Rock",
    "tags": [
      "Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://coworkerspdx.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "See You, SkyKing",
        "type": "track",
        "url": "https://coworkerspdx.bandcamp.com/track/see-you-skyking"
      },
      {
        "title": "Irvington Sessions Demo",
        "type": "album",
        "url": "https://coworkerspdx.bandcamp.com/album/irvington-sessions-demo"
      }
    ]
  },
  {
    "name": "Lucas Treptow",
    "location": "Oregon",
    "bandcampUrl": "https://lucastreptow.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a2510381483_10.jpg",
    "bio": "track by Lucas Treptow",
    "submittedGenre": "Americana",
    "tags": [
      "Americana"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://lucastreptow.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Half Street",
        "type": "track",
        "url": "https://lucastreptow.bandcamp.com/track/half-street/"
      }
    ]
  },
  {
    "name": "Herr God",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://herrgod.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0039350700_10.jpg",
    "bio": "slowgaze from portland, oregon",
    "submittedGenre": "Shoegaze / Dream Pop",
    "tags": [
      "Shoegaze / Dream Pop"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://herrgod.bandcamp.com/"
      }
    ],
    "releases": []
  },
  {
    "name": "Black Dwarf",
    "location": "Seattle, Washington",
    "bandcampUrl": "https://blackdwarfband.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a2392262368_10.jpg",
    "bio": "Black Dwarf is in the kitchen and the kettle is whistling. Something new is on the way. Hailing from Seattle and hauling freight cars full of post-punk jangle and psychedelic haze, Black Dwarf is the perfect blend of all the stuff you want to get from your rock and roll. ... more",
    "submittedGenre": "Post-punk",
    "tags": [
      "Post-punk"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://blackdwarfband.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Stranger",
        "type": "track",
        "url": "https://blackdwarfband.bandcamp.com/track/stranger/"
      }
    ]
  },
  {
    "name": "Summer Sleeves",
    "location": "Seattle, Washington",
    "bandcampUrl": "https://summersleeves1.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0045872434_10.jpg",
    "bio": "Summer Sleeves is a pop rock outfit from West Seattle, WA. Mainly lead by singer/songwriter Jeremy Wayne, with friends on board for navigating. Their 3rd album, \"I'm Shelling Real Daggers\" will be out Sept 4th.",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://summersleeves1.bandcamp.com/"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/summer.sleeves.1"
      }
    ],
    "releases": []
  },
  {
    "name": "generifus",
    "location": "Olympia, Washington",
    "bandcampUrl": "https://generifus.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0048089262_10.jpg",
    "bio": "Spencer Sult with different buds playing live.. generifus@gmail.com",
    "submittedGenre": "Indie Folk",
    "tags": [
      "Indie Folk"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://generifus.bandcamp.com/"
      },
      {
        "label": "generifus.com",
        "url": "http://generifus.com"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/generifus/"
      },
      {
        "label": "Twitter",
        "url": "https://twitter.com/spencersult/"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/generifus/"
      }
    ],
    "releases": [
      {
        "title": "Nightmare on Yelm Street",
        "type": "track",
        "url": "https://generifus.bandcamp.com/track/nightmare-on-yelm-street-2"
      },
      {
        "title": "Bird Beak",
        "type": "album",
        "url": "https://generifus.bandcamp.com/album/bird-beak"
      },
      {
        "title": "Summerberrys",
        "type": "album",
        "url": "https://generifus.bandcamp.com/album/summerberrys"
      },
      {
        "title": "Rearrangel",
        "type": "album",
        "url": "https://generifus.bandcamp.com/album/rearrangel"
      },
      {
        "title": "Southpaw",
        "type": "album",
        "url": "https://generifus.bandcamp.com/album/southpaw"
      },
      {
        "title": "Live in LA March 1st, 2020",
        "type": "album",
        "url": "https://generifus.bandcamp.com/album/live-in-la-march-1st-2020"
      }
    ]
  },
  {
    "name": "Former Jock",
    "location": "Seattle, Washington",
    "bandcampUrl": "https://formerjock.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0047987494_10.jpg",
    "bio": "Bringing together the talents of singer Spencer Bennett, bassist Jeff Harder, guitarist Michael Vostatek, and drummer Adrian La Reyna, Former Jock is a band bursting at the seams with big catchy choruses, energetic grooves, and loud punchy guitars. It’s a shot in the arm of an old favorite in the Northwest. ... more",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://formerjock.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Intuition",
        "type": "track",
        "url": "https://formerjock.bandcamp.com/track/intuition"
      },
      {
        "title": "Bad Movies",
        "type": "track",
        "url": "https://formerjock.bandcamp.com/track/bad-movies"
      },
      {
        "title": "Olympia",
        "type": "track",
        "url": "https://formerjock.bandcamp.com/track/olympia"
      }
    ]
  },
  {
    "name": "Change Life",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://changelife.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a2877844579_10.jpg",
    "bio": "Change Life, change the world. These two things make only one for us.",
    "submittedGenre": "Post-punk",
    "tags": [
      "Post-punk"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://changelife.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Change Life",
        "type": "album",
        "url": "https://changelife.bandcamp.com/album/change-life/"
      }
    ]
  },
  {
    "name": "The Second Half Walters",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://thesecondhalfwalters.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a2330501031_10.jpg",
    "bio": "The Second Half Walters is an indie punk band from Portland, OR. They write energetic songs, with big dynamic shifts and poppy melodies, all backed up with grit and speed. The lineup is: Bobby Naughton on lead vocals and guitar, Ben Goldberg on lead guitar/vocals, Ellie Barany on keyboard/vocals, Dylan Nanney on bass, and Alonzo Watson on drums. ... more",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://thesecondhalfwalters.bandcamp.com/"
      },
      {
        "label": "linktr.ee",
        "url": "https://linktr.ee/secondhalfwalters"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/secondhalfwalters"
      },
      {
        "label": "tiktok.com",
        "url": "https://www.tiktok.com/@secondhalfwalters"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/secondhalfwalters"
      }
    ],
    "releases": [
      {
        "title": "Brain Garden",
        "type": "album",
        "url": "https://thesecondhalfwalters.bandcamp.com/album/brain-garden-2/"
      }
    ]
  },
  {
    "name": "Hadley Parrish-Cotton",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://hadleyparrishcotton.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0041266452_10.jpg",
    "bio": "Making music that toes the line between folk, emo, and country in Portland, Oregon",
    "submittedGenre": "Folk",
    "tags": [
      "Folk"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://hadleyparrishcotton.bandcamp.com/"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/HadleyPCMusic/"
      }
    ],
    "releases": [
      {
        "title": "Quit Smoking",
        "type": "album",
        "url": "https://hadleyparrishcotton.bandcamp.com/album/quit-smoking"
      },
      {
        "title": "States Between",
        "type": "album",
        "url": "https://hadleyparrishcotton.bandcamp.com/album/states-between"
      },
      {
        "title": "States Between (Single)",
        "type": "track",
        "url": "https://hadleyparrishcotton.bandcamp.com/track/states-between-single"
      },
      {
        "title": "Ship In a Bottle",
        "type": "album",
        "url": "https://hadleyparrishcotton.bandcamp.com/album/ship-in-a-bottle"
      },
      {
        "title": "Sophomore (Demos)",
        "type": "album",
        "url": "https://hadleyparrishcotton.bandcamp.com/album/sophomore-demos"
      }
    ]
  },
  {
    "name": "The Timely Tragedy",
    "location": "Chelan, Washington",
    "bandcampUrl": "https://thetimelytragedy.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0040265184_10.jpg",
    "bio": "The Timely Tragedy is an Alternative Rock band out of Central Washington State. Their sound is reminiscent of 90's Alternative Rock with a modern, melodic twist and are known for their intricate instrumentals and thought provoking lyrics. The Timely Tragedy is: Matthew Sherrard - Guitar & Lead Vocals Kevin Morgan - Drums/Backing Vox Chad Duvall - Guitar Nat Heck - Bass ... more",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://thetimelytragedy.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "The Afterglow",
        "type": "album",
        "url": "https://thetimelytragedy.bandcamp.com/album/the-afterglow-2"
      },
      {
        "title": "Our Own Advice",
        "type": "track",
        "url": "https://thetimelytragedy.bandcamp.com/track/our-own-advice"
      },
      {
        "title": "EGO DEATH",
        "type": "track",
        "url": "https://thetimelytragedy.bandcamp.com/track/ego-death-2"
      },
      {
        "title": "The Afterglow",
        "type": "track",
        "url": "https://thetimelytragedy.bandcamp.com/track/the-afterglow"
      },
      {
        "title": "Will We Ever See The Truth? (Live Version)",
        "type": "track",
        "url": "https://thetimelytragedy.bandcamp.com/track/will-we-ever-see-the-truth-live-version"
      },
      {
        "title": "Social Animals",
        "type": "track",
        "url": "https://thetimelytragedy.bandcamp.com/track/social-animals"
      }
    ]
  },
  {
    "name": "Echo Ravine",
    "location": "Seattle, Washington",
    "bandcampUrl": "https://echoravine.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0036944601_10.jpg",
    "bio": "Echo Ravine is: Emily Koo: Bass, Vocals Sean Foe: Guitar Tim Meinig: Drums Chris Early: Keys",
    "submittedGenre": "Alternative",
    "tags": [
      "Alternative"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://echoravine.bandcamp.com/"
      },
      {
        "label": "echoravine.com",
        "url": "http://echoravine.com"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/echoravine/"
      }
    ],
    "releases": [
      {
        "title": "Feign",
        "type": "album",
        "url": "https://echoravine.bandcamp.com/album/feign"
      },
      {
        "title": "Echo Ravine",
        "type": "album",
        "url": "https://echoravine.bandcamp.com/album/echo-ravine"
      },
      {
        "title": "Urges",
        "type": "track",
        "url": "https://echoravine.bandcamp.com/track/urges"
      },
      {
        "title": "Dweller",
        "type": "album",
        "url": "https://echoravine.bandcamp.com/album/dweller"
      },
      {
        "title": "Silver Bells",
        "type": "track",
        "url": "https://echoravine.bandcamp.com/track/silver-bells"
      }
    ]
  },
  {
    "name": "Antiquated Future Records",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://antiquatedfuture.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0036017383_10.jpg",
    "bio": "A cassette tape & record label of slightly-skewed pop, indie rock, lo-fi folk, oddball electronic, and soundscape wizardry. A division of the Antiquated Future zine distro & online store. Since 2008.",
    "submittedGenre": "Indie Pop",
    "tags": [
      "Indie Pop"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://antiquatedfuture.bandcamp.com/"
      },
      {
        "label": "antiquatedfuture.com",
        "url": "http://www.antiquatedfuture.com"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/antiquatedfuturedistro/"
      },
      {
        "label": "SoundCloud",
        "url": "http://soundcloud.com/antiquated-future-records"
      }
    ],
    "releases": [
      {
        "title": "Home Sick Guidon Bear",
        "type": "album",
        "url": "https://antiquatedfuture.bandcamp.com/album/home-sick"
      },
      {
        "title": "Set Up on the Leaves Golden Tiles",
        "type": "album",
        "url": "https://antiquatedfuture.bandcamp.com/album/set-up-on-the-leaves"
      },
      {
        "title": "Exploding House Corespondents",
        "type": "album",
        "url": "https://antiquatedfuture.bandcamp.com/album/exploding-house"
      },
      {
        "title": "Wind Inside Half Shadow",
        "type": "album",
        "url": "https://antiquatedfuture.bandcamp.com/album/wind-inside"
      },
      {
        "title": "Screamin' Inside Your Heart!!! Little Angry & The Sweets",
        "type": "album",
        "url": "https://antiquatedfuture.bandcamp.com/album/screamin-inside-your-heart"
      },
      {
        "title": "Tender Revolutions Dao Strom",
        "type": "album",
        "url": "https://antiquatedfuture.bandcamp.com/album/tender-revolutions"
      }
    ]
  },
  {
    "name": "Subvert Savant",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://subvertsavant.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a0899874048_10.jpg",
    "bio": "Dreamscape messages. Bass loops grind and groove. Heavy tone, sparkle and decay.",
    "submittedGenre": "Psych / Psychedelic",
    "tags": [
      "Psych / Psychedelic"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://subvertsavant.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "The New Age",
        "type": "album",
        "url": "https://subvertsavant.bandcamp.com/album/the-new-age/"
      }
    ]
  },
  {
    "name": "Charmed, I'm Sure",
    "location": "Seattle, Washington",
    "bandcampUrl": "https://charmedimsureseattle.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a1580649287_10.jpg",
    "bio": "shoegazey gothy sad gals",
    "submittedGenre": "Shoegaze / Dream Pop",
    "tags": [
      "Shoegaze / Dream Pop"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://charmedimsureseattle.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "when you speak",
        "type": "track",
        "url": "https://charmedimsureseattle.bandcamp.com/track/when-you-speak/"
      }
    ]
  },
  {
    "name": "westhelion",
    "location": "",
    "bandcampUrl": "https://westhelion.bandcamp.com/",
    "image": "",
    "bio": "",
    "submittedGenre": "Other",
    "tags": [
      "Other"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://westhelion.bandcamp.com/"
      }
    ],
    "releases": []
  },
  {
    "name": "Zerofold",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://zerofold.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a0839888634_10.jpg",
    "bio": "post-genre instrumental music from portland oregon usa",
    "submittedGenre": "Post-Rock",
    "tags": [
      "Post-Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://zerofold.bandcamp.com/"
      },
      {
        "label": "YouTube",
        "url": "https://www.youtube.com/channel/UChMGY6Crp2INKvJl3kIXNog"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/zerofold.exe/"
      },
      {
        "label": "tiktok.com",
        "url": "https://www.tiktok.com/@zerofold.exe"
      },
      {
        "label": "SoundCloud",
        "url": "https://soundcloud.com/zerofold"
      }
    ],
    "releases": [
      {
        "title": "Zerofold EP",
        "type": "album",
        "url": "https://zerofold.bandcamp.com/album/zerofold-ep/"
      }
    ]
  },
  {
    "name": "Woolly Sweaters",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://woollysweaters.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a0190078303_10.jpg",
    "bio": "from the weird city, Woolly Sweaters encases stories into a neat little basket, full of love & loss, isolation or an appropriate amount of medication. just a quauple of a band. ya know?",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://woollysweaters.bandcamp.com/"
      },
      {
        "label": "bsky.app",
        "url": "https://bsky.app/profile/woollysweaters.bsky.social"
      },
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/woollysweatersmusic/"
      },
      {
        "label": "tiktok.com",
        "url": "https://www.tiktok.com/@woollysweatersmus"
      }
    ],
    "releases": [
      {
        "title": "I Didn't Know It Was Your Birthday",
        "type": "track",
        "url": "https://woollysweaters.bandcamp.com/track/i-didnt-know-it-was-your-birthday-2/"
      }
    ]
  },
  {
    "name": "Jay Alm",
    "location": "Missoula, montana",
    "bandcampUrl": "https://jayalmmusic.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0019437990_10.jpg",
    "bio": "Jay Alm plays a scathing, soulful blend of Acoustic Alternative Psychedelia and Rootsy, Lyrical Meanderings. Expect 6 and 12 string guitar, the occasional mandolin, a capella audio poetry, and intimate scratch-born vocals. Based out of Jackson, Wyoming, Jay radiates a poignant, playful take in his quasi-alternative folk-isms and a head-in-the-clouds-approach to biting acoustic rock. ... more",
    "submittedGenre": "Alternative",
    "tags": [
      "Alternative"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://jayalmmusic.bandcamp.com/"
      },
      {
        "label": "jayalmmusic.com",
        "url": "http://www.jayalmmusic.com"
      }
    ],
    "releases": [
      {
        "title": "To My Friends Through My Pens",
        "type": "album",
        "url": "https://jayalmmusic.bandcamp.com/album/to-my-friends-through-my-pens"
      },
      {
        "title": "Tides Of You",
        "type": "track",
        "url": "https://jayalmmusic.bandcamp.com/track/tides-of-you-2"
      },
      {
        "title": "In The Magic Of The Mud",
        "type": "album",
        "url": "https://jayalmmusic.bandcamp.com/album/in-the-magic-of-the-mud"
      },
      {
        "title": "Luna's Appendix",
        "type": "album",
        "url": "https://jayalmmusic.bandcamp.com/album/lunas-appendix"
      },
      {
        "title": "To The Moon In Your Skull",
        "type": "album",
        "url": "https://jayalmmusic.bandcamp.com/album/to-the-moon-in-your-skull"
      },
      {
        "title": "All The Birds Get Dizzy",
        "type": "album",
        "url": "https://jayalmmusic.bandcamp.com/album/all-the-birds-get-dizzy"
      }
    ]
  },
  {
    "name": "Cory Burnsed",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://coryburnsed.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/blank.gif",
    "bio": "1 track album",
    "submittedGenre": "Garage Rock",
    "tags": [
      "Garage Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://coryburnsed.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Acoustically Retarded",
        "type": "album",
        "url": "https://coryburnsed.bandcamp.com/album/acoustically-retarded/"
      }
    ]
  },
  {
    "name": "Charles & Ritchie",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://charlesandritchie.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0048899426_10.jpg",
    "bio": "",
    "submittedGenre": "Americana",
    "tags": [
      "Americana"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://charlesandritchie.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "The Magic",
        "type": "album",
        "url": "https://charlesandritchie.bandcamp.com/album/the-magic"
      },
      {
        "title": "Slow Motion Love",
        "type": "album",
        "url": "https://charlesandritchie.bandcamp.com/album/slow-motion-love"
      },
      {
        "title": "Western Eagle / Eulogy",
        "type": "album",
        "url": "https://charlesandritchie.bandcamp.com/album/western-eagle-eulogy"
      },
      {
        "title": "Kill Your Darlings",
        "type": "album",
        "url": "https://charlesandritchie.bandcamp.com/album/kill-your-darlings"
      }
    ]
  },
  {
    "name": "Human Hollow",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://humanhollowmusic.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0048625582_10.jpg",
    "bio": "Human Hollow is a Portland-based dark-synthpop act composed of Austin McKee (AKA Nomenclature) & Lucia Luna. Formed in the spring of 2024, this darkwave duo delivers a mix of Industrial-infused synthpop, post punk, dreamwave, alternative rock. Ethereal vocals, haunting hooks, and atmospheric synths are led by driving basslines and 80s-style drums. ... more",
    "submittedGenre": "Alternative",
    "tags": [
      "Alternative"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://humanhollowmusic.bandcamp.com/"
      },
      {
        "label": "linktr.ee",
        "url": "https://linktr.ee/Humanhollowmusic"
      }
    ],
    "releases": [
      {
        "title": "Sulfur",
        "type": "track",
        "url": "https://humanhollowmusic.bandcamp.com/track/sulfur"
      },
      {
        "title": "Red Rover",
        "type": "track",
        "url": "https://humanhollowmusic.bandcamp.com/track/red-rover"
      },
      {
        "title": "Could You Feel It Again?",
        "type": "track",
        "url": "https://humanhollowmusic.bandcamp.com/track/could-you-feel-it-again"
      },
      {
        "title": "Eraser",
        "type": "album",
        "url": "https://humanhollowmusic.bandcamp.com/album/eraser"
      },
      {
        "title": "Delgado",
        "type": "album",
        "url": "https://humanhollowmusic.bandcamp.com/album/delgado"
      },
      {
        "title": "Playing Dead",
        "type": "album",
        "url": "https://humanhollowmusic.bandcamp.com/album/playing-dead"
      }
    ]
  },
  {
    "name": "Claire Conway",
    "location": "Seattle, Washington",
    "bandcampUrl": "https://claireconway.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0026519175_10.jpg",
    "bio": "",
    "submittedGenre": "Indie Folk",
    "tags": [
      "Indie Folk"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://claireconway.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Psychic",
        "type": "album",
        "url": "https://claireconway.bandcamp.com/album/psychic"
      },
      {
        "title": "Banks",
        "type": "track",
        "url": "https://claireconway.bandcamp.com/track/banks"
      },
      {
        "title": "Faraway Cars",
        "type": "track",
        "url": "https://claireconway.bandcamp.com/track/faraway-cars"
      },
      {
        "title": "Be Good EP",
        "type": "album",
        "url": "https://claireconway.bandcamp.com/album/be-good-ep"
      }
    ]
  },
  {
    "name": "Glass Rabbit",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://glassrabbit.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0048695038_10.jpg",
    "bio": "A Portland, OR based band with a little shoegaze, a bit of psychedelia, and plenty of rock n roll riffs.",
    "submittedGenre": "Shoegaze / Dream Pop",
    "tags": [
      "Shoegaze / Dream Pop"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://glassrabbit.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Soft Explosion",
        "type": "track",
        "url": "https://glassrabbit.bandcamp.com/track/soft-explosion"
      },
      {
        "title": "Damn Shame GLASS RABBIT",
        "type": "track",
        "url": "https://glassrabbit.bandcamp.com/track/damn-shame"
      },
      {
        "title": "The Goo Sessions",
        "type": "album",
        "url": "https://glassrabbit.bandcamp.com/album/the-goo-sessions"
      }
    ]
  },
  {
    "name": "David Ward",
    "location": "Vancouver, British Columbia",
    "bandcampUrl": "https://davidwardmusic.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a0668035501_10.jpg",
    "bio": "\"Imagine Jeff Buckley’s untethered falsetto with Stevie Wonder’s warm, grainy tenor...David Ward has mastered both, plus all points between. Ward is clearly a versatile and ambitious talent.\" Uncut",
    "submittedGenre": "Alternative",
    "tags": [
      "Alternative"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://davidwardmusic.bandcamp.com/"
      },
      {
        "label": "davidwardmusic.com",
        "url": "http://www.davidwardmusic.com"
      },
      {
        "label": "Facebook",
        "url": "http://www.facebook.com/davidwardmusic"
      },
      {
        "label": "YouTube",
        "url": "http://www.youtube.com/davidwardmusic"
      },
      {
        "label": "Instagram",
        "url": "http://www.instagram.com/davidwardmusic"
      }
    ],
    "releases": [
      {
        "title": "In The Soil Beneath The Stones",
        "type": "album",
        "url": "https://davidwardmusic.bandcamp.com/album/in-the-soil-beneath-the-stones/"
      }
    ]
  },
  {
    "name": "matheshall",
    "location": "",
    "bandcampUrl": "https://matheshall.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/blank.gif",
    "bio": "",
    "submittedGenre": "Indie Pop",
    "tags": [
      "Indie Pop"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://matheshall.bandcamp.com/"
      }
    ],
    "releases": []
  },
  {
    "name": "WOZE",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://woze.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a2235521987_10.jpg",
    "bio": "track by WOZE",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://woze.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Tornado Warning",
        "type": "track",
        "url": "https://woze.bandcamp.com/track/tornado-warning/"
      }
    ]
  },
  {
    "name": "Bug Complex",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://bugcomplex.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0033178742_10.jpg",
    "bio": "About Bug Complex Joel Ford - vocals, ukulele, electronics, tenor sax Heidi J. Aspuro - bari sax, trumpet, vocals Azalea Jane - bass, vocals, maybe even keyboard Charlie Kent-Barker IV - guitar Ragon Linde - drums, vocals Daniel Vega - alto sax, keyboard ... more",
    "submittedGenre": "Alternative",
    "tags": [
      "Alternative"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://bugcomplex.bandcamp.com/"
      },
      {
        "label": "Facebook",
        "url": "https://www.facebook.com/bug.complex"
      }
    ],
    "releases": [
      {
        "title": "Humbug: Live at the White Eagle",
        "type": "album",
        "url": "https://bugcomplex.bandcamp.com/album/humbug-live-at-the-white-eagle"
      },
      {
        "title": "Your First Ocean",
        "type": "track",
        "url": "https://bugcomplex.bandcamp.com/track/your-first-ocean"
      }
    ]
  },
  {
    "name": "Compact 56",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://compact56.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a2790493719_10.jpg",
    "bio": "8 track album",
    "submittedGenre": "Punk",
    "tags": [
      "Punk"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://compact56.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "Your Future Is A Horror Story Written By Your Crimes",
        "type": "album",
        "url": "https://compact56.bandcamp.com/album/your-future-is-a-horror-story-written-by-your-crimes/"
      }
    ]
  },
  {
    "name": "Jacqueline Hyde",
    "location": "Portland, Oregon",
    "bandcampUrl": "https://jacquelinehyde.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0037747313_10.jpg",
    "bio": "i don't know what to say. listen if u like.",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://jacquelinehyde.bandcamp.com/"
      }
    ],
    "releases": [
      {
        "title": "truth",
        "type": "album",
        "url": "https://jacquelinehyde.bandcamp.com/album/truth"
      },
      {
        "title": "end of august",
        "type": "track",
        "url": "https://jacquelinehyde.bandcamp.com/track/end-of-august"
      },
      {
        "title": "Cheyne Stokes",
        "type": "track",
        "url": "https://jacquelinehyde.bandcamp.com/track/cheyne-stokes"
      },
      {
        "title": "FU//ILY",
        "type": "track",
        "url": "https://jacquelinehyde.bandcamp.com/track/fu-ily"
      },
      {
        "title": "Black Hole",
        "type": "track",
        "url": "https://jacquelinehyde.bandcamp.com/track/black-hole-2"
      },
      {
        "title": "Beware of the Dogs",
        "type": "album",
        "url": "https://jacquelinehyde.bandcamp.com/album/beware-of-the-dogs"
      }
    ]
  },
  {
    "name": "Monopines",
    "location": "Moscow, Idaho",
    "bandcampUrl": "https://monopines.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/0041666354_10.jpg",
    "bio": "Some music from Moscow, Idaho",
    "submittedGenre": "Indie Rock",
    "tags": [
      "Indie Rock"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://monopines.bandcamp.com/"
      },
      {
        "label": "open.spotify.com",
        "url": "https://open.spotify.com/album/6EtwcwMB8gUSklKb5t5SJh?si=pPIe91ZER1-KWcl-bAtXmQ&dl_branch=1"
      },
      {
        "label": "music.apple.com",
        "url": "https://music.apple.com/us/album/era-adieu/1575318108"
      },
      {
        "label": "YouTube",
        "url": "https://music.youtube.com/playlist?list=OLAK5uy_lPgbOolbqtcVYfyrYfIR9gjC4DnKis_rQ&feature=share"
      }
    ],
    "releases": [
      {
        "title": "My Old Friends",
        "type": "track",
        "url": "https://monopines.bandcamp.com/track/my-old-friends"
      },
      {
        "title": "Hindsight Horoscope",
        "type": "track",
        "url": "https://monopines.bandcamp.com/track/hindsight-horoscope"
      },
      {
        "title": "Standard Candle",
        "type": "album",
        "url": "https://monopines.bandcamp.com/album/standard-candle"
      },
      {
        "title": "Superwide EP",
        "type": "album",
        "url": "https://monopines.bandcamp.com/album/superwide-ep"
      },
      {
        "title": "Era Adieu",
        "type": "album",
        "url": "https://monopines.bandcamp.com/album/era-adieu"
      }
    ]
  },
  {
    "name": "rachel meyer block",
    "location": "Tacoma, Washington",
    "bandcampUrl": "https://rachelblock.bandcamp.com/",
    "image": "https://f4.bcbits.com/img/a1258029231_10.jpg",
    "bio": "i make music for indoor cats.",
    "submittedGenre": "Indie Folk",
    "tags": [
      "Indie Folk"
    ],
    "links": [
      {
        "label": "Bandcamp",
        "url": "https://rachelblock.bandcamp.com/"
      },
      {
        "label": "Instagram",
        "url": "http://instagram.com/rachelmeyerblock"
      }
    ],
    "releases": [
      {
        "title": "washington",
        "type": "track",
        "url": "https://rachelblock.bandcamp.com/track/washington/"
      }
    ]
  }
];
