/* Sourced context for the post-listening story panel. Edit this file, not songs.js. */

const HS_SOURCES = {
  audiomack: { label: "Herman Suede on Audiomack", url: "https://audiomack.com/hermansuede" },
  citi: { label: "Citi Newsroom profile", url: "https://www.citinewsroom.com/2018/05/herman-suede-15-year-old-ghanaian-musician-warms-up-for-bigger-surprises" },
  gbc: { label: "GBC Ghana interview", url: "https://www.gbcghanaonline.com/entertainment/i-started-playing-classical-piano-at-age-5-herman-suede/2021" },
  profile: { label: "Unorthodox Reviews profile", url: "https://unorthodoxreviews.com/herman-suede" },
  bitterSweet: { label: "Bitter Sweet EP review", url: "https://unorthodoxreviews.com/herman-suede-ep-bitter-sweet" },
  bitterSweetAlbum: { label: "Bitter Sweet on Audiomack", url: "https://audiomack.com/hermansuede/album/bitter-sweet-2" },
  wonderfulAlbum: { label: "A Wonderful Time on Audiomack", url: "https://audiomack.com/hermansuede/album/a-wonderful-time" },
  wonderfulReview: { label: "A Wonderful Time review", url: "https://unorthodoxreviews.com/herman-suede-a-wonderful-time-ep" },
  replay: { label: "The Replay Magazine", url: "https://thereplaymag.com/2023/11/08/herman-suede-unwraps-a-wonderful-time-ep-your-holiday-musical-gift" },
  yfm: { label: "YFM Ghana interview", url: "https://yfmghana.com/my-bitter-sweet-ep-has-influenced-my-love-life-herman-suede/" },
  native: { label: "The NATIVE", url: "https://thenativemag.com/essentials-herman-uedes-hi-im-herman" },
};

window.HERMAN_STORIES = {
  artist: {
    name: "Herman Suede",
    detail: "Born Jason Herman Bortei-Doku on 21 November 2002; began classical piano at five and studied piano and music theory through high school.",
    sources: [HS_SOURCES.citi, HS_SOURCES.gbc, HS_SOURCES.profile],
  },

  albums: {
    "Bitter Sweet": {
      paragraphs: [
        "The five-track EP was framed by Herman Suede as a study of love in all its mixed forms. GBC Ghana reports that he wanted to show love is “a bitter-sweet experience,” and YFM quotes him saying the title captures the ups and downs of relationships.",
        "Unorthodox Reviews describes the project as tracing the life-cycle of love. Audiomack and Apple list the EP in October 2021; published producer lists differ, so the people panel uses the per-track credits shown on the release itself where available.",
      ],
      sources: [HS_SOURCES.yfm, HS_SOURCES.gbc, HS_SOURCES.bitterSweet, HS_SOURCES.bitterSweetAlbum],
    },

    "A Wonderful Time": {
      paragraphs: [
        "This four-track EP arrived on 9 November 2023. Unorthodox Reviews describes it as a project about celebration, freedom and joy — a call to shed stress through love, partying, road trips or self-care.",
        "The four songs move from an alté-tinged opener through Afrobeats and highlife/palm-wine textures to an Amapiano-inflected closer, with Benty and Niashun named as features.",
      ],
      sources: [HS_SOURCES.wonderfulReview, HS_SOURCES.wonderfulAlbum, HS_SOURCES.replay],
    },

    "Hi, I'm Herman": {
      paragraphs: [
        "Unorthodox Reviews says Herman Suede first caught attention at 15 with the break-out single “Be Mine,” and calls this his debut EP. The catalogue's entries from the project include collaborations with Asi and RJZ and the self-produced “The Friend Zone.”",
        "Sources disagree on whether the EP appeared in 2018 or 2019, so this panel does not assign a single year.",
      ],
      sources: [HS_SOURCES.bitterSweet, HS_SOURCES.native, HS_SOURCES.audiomack],
    },
  },

  tracks: {
    "she-get-5103344": {
      lede: "A 2026 return single sung in Ga, built around indigenous percussion and modern synth-driven drums and bass.",
      paragraphs: [
        "Music Arena GH reports that “She Get” marked the end of a period away from music for academic studies. It notes Ga vocals over indigenous percussion, synth-driven drums and bass, and a playful lyric that mentions Dansoman and the French phrase “Comment tu t'appelles, bonjour.”",
        "Audiomack lists the release date as 25 November 2026 and the line as 2026 rain. labs, under exclusive license from Herman Suede Productions.",
      ],
      people: [
        { role: "Artist", name: "Herman Suede", detail: "Born Jason Herman Bortei-Doku on 21 November 2002; began classical piano at five and studied piano and music theory through high school." },
        { role: "Producer", name: "MILN and BNYX®", detail: "Production credit reported by Voxtrendy; Audiomack's upload does not show a producer field." },
      ],
      sources: [
        { label: "Music Arena GH", url: "https://musicarenagh.com/herman-suede-returns-to-active-music-with-new-single-she-get?fsp_sid=15675" },
        { label: "Voxtrendy", url: "https://web.voxtrendy.net/new-songs/herman-suede-she-get/" },
        { label: "Audiomack release", url: "https://audiomack.com/hermansuede/song/she-get-5103344" },
      ],
    },

    "one-by-one-ii": {
      lede: "A 2025 remix of the 2020 love song, reuniting Herman Suede with Sierra Leonean singer The Therapist.",
      paragraphs: [
        "Audiomack's description of the original says Herman sings about meeting a beautiful girl at a party and wanting to give her his undivided attention, “taking it one step at a time.” The remix keeps that slow-love idea and adds The Therapist's verse.",
        "Groove Africa reports this was the pair's second collaboration after The Therapist's “Gobe,” and quotes the team saying The Therapist “brought exactly the right energy to expand the story we're telling about taking things slow in love.”",
        "Audiomack lists 5 June 2025 and ℗ 2025 Tieme Music. No producer is shown on that upload.",
      ],
      people: [
        { role: "Artist", name: "Herman Suede", detail: "Ghanaian Afrobeats / Afrosounds artist." },
        { role: "Featured artist", name: "The Therapist", detail: "Sierra Leonean singer; second collaboration with Herman Suede after “Gobe.”" },
        { role: "Producer", name: "Not listed on Audiomack", detail: "No producer credit is shown on this upload." },
      ],
      sources: [
        { label: "Audiomack original", url: "https://audiomack.com/hermansuede/song/one-by-one" },
        { label: "Audiomack remix", url: "https://audiomack.com/hermansuede/song/one-by-one-ii" },
        { label: "Groove Africa", url: "https://groove-africa.com/herman-suede-taps-the-therapist-for-one-by-one-remix/" },
        { label: "Apple Music", url: "https://music.apple.com/us/song/one-by-one-ii/1814555769" },
      ],
    },

    "kumbaya-we-dey-remix": {
      lede: "A 2024 Afro-house / dance reworking of the faith-grounded 2022 single, credited to Herman Suede and We Dey.",
      paragraphs: [
        "Audiomack tags the remix Afro-House and Dance, lists an Electronic genre, and gives 22 November 2024 with ℗ 2024 Lekke Records. Beatport confirms the same artists, date and label.",
        "The original “Kumbaya” was described by Herman Suede as “a spiritual manifestation of good things to come for him and any listener who believes.” No reliable published source explains how We Dey changed the song, so this panel does not invent a remix story.",
      ],
      people: [
        { role: "Artist", name: "Herman Suede", detail: "Ghanaian Afrobeats / Afrosounds artist." },
        { role: "Featured artist", name: "We Dey", detail: "Credited alongside Herman Suede on the Audiomack and Beatport releases." },
        { role: "Producer", name: "Not listed on Audiomack", detail: "No producer credit is shown on this upload." },
      ],
      sources: [
        { label: "Audiomack remix", url: "https://audiomack.com/hermansuede/song/kumbaya-we-dey-remix" },
        { label: "Beatport", url: "https://www.beatport.com/release/kumbaya-we-dey-remix/4799623" },
        { label: "Unorthodox Reviews", url: "https://unorthodoxreviews.com/herman-suede-kumbaya" },
      ],
    },

    "how-dare-you": {
      lede: "A 2024 Afrobeats single that turns love into a question — and folds in a Ga chant from the Homowo festival.",
      paragraphs: [
        "GhanaWeb reports that the song “reframes love into a kind of pain and discomfort,” as Herman Suede questions a love interest's hold over him, and notes soothing guitar riffs and a popular Ga chant from Homowo in the chorus.",
        "G.V Made It, an 18-year-old Ghanaian producer at the time, is credited on the release; Audiomack lists the producer as GV and the date as 24 April 2024.",
        "The visualizer pays homage to Homowo and includes a cameo from identical twin singing duo Lali X Lola, according to Unorthodox Reviews.",
      ],
      people: [
        { role: "Artist", name: "Herman Suede", detail: "Ghanaian Afrobeats / Afrosounds artist." },
        { role: "Producer", name: "G.V Made It (GV)", detail: "18-year-old Ghanaian producer credited by GhanaWeb; Audiomack lists “GV.”" },
        { role: "Visualizer cameo", name: "Lali X Lola", detail: "Identical twin singing duo in the visualizer, per Unorthodox Reviews." },
      ],
      sources: [
        { label: "GhanaWeb", url: "https://www.ghanaweb.com/GhanaHomePage/entertainment/Herman-Suede-out-with-How-Dare-You-1927619" },
        { label: "Audiomack release", url: "https://audiomack.com/hermansuede/song/how-dare-you" },
        { label: "Visualizer review", url: "https://unorthodoxreviews.com/herman-suede-how-dare-you-visualizer" },
      ],
    },

    "vanilla": {
      lede: "The alté-tinged opener to A Wonderful Time.",
      paragraphs: [
        "Unorthodox Reviews calls it a “vibrant alté-inspired intro song” for the four-track EP about celebration, freedom and joy.",
        "The Replay Magazine lists production by Oshunda. Audiomack's upload does not show a producer field.",
      ],
      people: [
        { role: "Artist", name: "Herman Suede", detail: "Ghanaian Afrobeats / Afrosounds artist." },
        { role: "Producer", name: "Oshunda", detail: "Production credit reported by The Replay Magazine; not shown in Audiomack's producer field." },
      ],
      sources: [HS_SOURCES.wonderfulReview, HS_SOURCES.replay, { label: "Audiomack release", url: "https://audiomack.com/hermansuede/song/vanilla" }],
    },

    "lose-control": {
      lede: "An Afrobeats love ballad with fellow Ghanaian artist Niashun.",
      paragraphs: [
        "Unorthodox Reviews describes it as a “traditional Afrobeats love ballad” about courting a love interest and losing control in the process.",
        "The Replay Magazine credits G.V Made It as producer. Audiomack lists the track under A Wonderful Time.",
      ],
      people: [
        { role: "Artist", name: "Herman Suede", detail: "Ghanaian Afrobeats / Afrosounds artist." },
        { role: "Featured artist", name: "Niashun", detail: "Fellow Ghanaian artist on the track." },
        { role: "Producer", name: "G.V Made It", detail: "Production credit reported by The Replay Magazine." },
      ],
      sources: [HS_SOURCES.wonderfulReview, HS_SOURCES.replay, { label: "Audiomack release", url: "https://audiomack.com/hermansuede/song/lose-control" }],
    },

    "wonderful-time": {
      lede: "A modern palm-wine and highlife rendition featuring UK artist Benty.",
      paragraphs: [
        "Unorthodox Reviews calls the track a “masterful modern rendition of Palm-wine and highlife music” with UK artist Benty.",
        "Audiomack and Apple Music list the release on 9 November 2023. Shazam metadata credits Benoit Benty and Herman Suede as writers; The Replay Magazine lists Avggie as producer.",
      ],
      people: [
        { role: "Artist", name: "Herman Suede", detail: "Ghanaian Afrobeats / Afrosounds artist." },
        { role: "Featured artist", name: "Benty", detail: "UK artist; Shazam metadata lists Benoit Benty as a co-writer." },
        { role: "Producer", name: "Avggie", detail: "Production credit reported by The Replay Magazine." },
      ],
      sources: [
        HS_SOURCES.wonderfulReview,
        { label: "Shazam metadata", url: "https://www.shazam.com/song/1710654850/wonderful-time-feat-benty" },
        { label: "Apple Music", url: "https://music.apple.com/gh/song/wonderful-time-feat-benty/1710654850" },
        HS_SOURCES.replay,
      ],
    },

    "final-destination": {
      lede: "An Amapiano-inflected closer described as the EP's most energetic performance.",
      paragraphs: [
        "Unorthodox Reviews calls it a “heavy Amapiano-infused club banger” and Herman's most energetic delivery on A Wonderful Time.",
        "Shazam metadata lists Jason Bortei-Doku as the writer and 9 November 2023 as the release date. The Replay Magazine credits Frosh Tunes as producer.",
      ],
      people: [
        { role: "Artist", name: "Herman Suede", detail: "Ghanaian Afrobeats / Afrosounds artist." },
        { role: "Writer", name: "Jason Bortei-Doku", detail: "Writing credit in Shazam's release metadata." },
        { role: "Producer", name: "Frosh Tunes", detail: "Production credit reported by The Replay Magazine." },
      ],
      sources: [
        HS_SOURCES.wonderfulReview,
        { label: "Shazam metadata", url: "https://www.shazam.com/song/1710654853/final-destination" },
        HS_SOURCES.replay,
      ],
    },

    "your-love": {
      lede: "An August 2023 romantic ballad built around amapiano-style log drums and guitar riffs.",
      paragraphs: [
        "iMullar describes it as a romantic ballad about love and affection for an unknown partner, with log drums conventionally used in amapiano and lead guitar riffs, and credits Skool Beatz as producer.",
        "The Replay Magazine reports that “Your Love” had gathered more than 250,000 streams across platforms by November 2023.",
      ],
      people: [
        { role: "Artist", name: "Herman Suede", detail: "Ghanaian Afrobeats / Afrosounds artist." },
        { role: "Producer", name: "Skool Beatz", detail: "Production credit reported by iMullar." },
      ],
      sources: [
        { label: "iMullar", url: "https://imullar.com/2023/08/10/herman-suede-releases-new-single-your-love" },
        HS_SOURCES.replay,
      ],
    },

    "kumbaya": {
      lede: "A 2022 faith-grounded afropop / amapiano single about protection and good things to come.",
      paragraphs: [
        "Unorthodox Reviews reports that the track was produced by Nigerian producer Frosh Tunes and mixed and mastered by Mike Mills. Herman Suede described it as “a spiritual manifestation of good things to come for him and any listener who believes.”",
        "Audiomack lists 21 October 2022, genre Afrosounds, tags including Amapiano, Motivation and Happy, and ℗ HS Productions / ONErpm. MoreBranches reports that he prays for God's protection while navigating life and his music career.",
      ],
      people: [
        { role: "Artist", name: "Herman Suede", detail: "Ghanaian Afrobeats / Afrosounds artist." },
        { role: "Producer", name: "Frosh Tunes", detail: "Nigerian producer credited by Unorthodox Reviews." },
        { role: "Mix and master", name: "Mike Mills", detail: "Mix and mastering credit reported by Unorthodox Reviews." },
      ],
      sources: [
        { label: "Unorthodox Reviews", url: "https://unorthodoxreviews.com/herman-suede-kumbaya" },
        { label: "Audiomack release", url: "https://audiomack.com/hermansuede/song/kumbaya" },
        { label: "MoreBranches", url: "https://morebranches.com/herman-suede-is-out-with-2022-debut-single-kumbaya" },
      ],
    },

    "01-naa-kwarley": {
      lede: "A heartbreak song personified by Naa Kwarley, a serial heartbreaker in the accompanying visuals.",
      paragraphs: [
        "In YFM's interview, Herman Suede says “Naa Kwarley is when the heartbreak comes in.” The49thStreet describes it as a heartbreak anthem written and performed in English and Ga.",
        "The same report says the visuals were directed by Abass and tell the story of Herman falling victim to Naa Kwarley, a serial heartbreaker. Unorthodox Reviews notes that Bitter Sweet was nominated for EP of the Year at the 3 Music Awards.",
      ],
      people: [
        { role: "Artist", name: "Herman Suede", detail: "Ghanaian Afrobeats / Afrosounds artist." },
        { role: "Video director", name: "Abass", detail: "Director of the cinematic “Naa Kwarley” visuals, per The49thStreet." },
        { role: "Producer", name: "Not listed on Audiomack", detail: "No producer credit is shown on this upload." },
      ],
      sources: [
        HS_SOURCES.yfm,
        { label: "The49thStreet", url: "https://the49thstreet.com/herman-suede-re-emerges-with-the-release-of-cinematic-visuals-for-album-favorite-naa-kwarley" },
        { label: "Unorthodox Reviews", url: "https://unorthodoxreviews.com/herman-suede-naa-kwarley-video" },
      ],
    },

    "let-it-flow": {
      lede: "A guitar-led Bitter Sweet track about professing feelings to a love interest.",
      paragraphs: [
        "YFM reports that Herman Suede describes “Let It Flow” as professing his feelings to the lady.",
        "Unorthodox Reviews notes “enchanting guitar strings laid over a dancehall-influenced rhythm.” Audiomack lists Ransum Beatz as the producer.",
      ],
      people: [
        { role: "Artist", name: "Herman Suede", detail: "Ghanaian Afrobeats / Afrosounds artist." },
        { role: "Producer", name: "Ransum Beatz", detail: "Producer credit on the public Audiomack release." },
      ],
      sources: [HS_SOURCES.yfm, HS_SOURCES.bitterSweet, { label: "Audiomack release", url: "https://audiomack.com/hermansuede/song/let-it-flow" }],
    },

    "on-my-own": {
      lede: "The post-heartbreak stage of the Bitter Sweet story: better off alone.",
      paragraphs: [
        "YFM quotes Herman Suede saying “On My Own” is where he is over the heartbreak and “back to factory settings,” better off on his own.",
        "Unorthodox Reviews calls it a break-up anthem built around the realization of unfaithfulness. Audiomack shows no producer credit on this upload.",
      ],
      people: [
        { role: "Artist", name: "Herman Suede", detail: "Ghanaian Afrobeats / Afrosounds artist." },
        { role: "Producer", name: "Not listed on Audiomack", detail: "No producer credit is shown on this upload." },
      ],
      sources: [HS_SOURCES.yfm, HS_SOURCES.bitterSweet],
    },

    "meant-for-you": {
      lede: "An anniversary song about reassurance after winning the person over.",
      paragraphs: [
        "YFM describes “Meant For You” as an anniversary song where Herman has won the lady over and reassures her that he is the one for her.",
        "Beatznation lists Director Abass as video director, Shadxw as producer, MikeMillzOnEm for mix and master, and HS Productions as executive producer. Audiomack also lists Shadxw.",
      ],
      people: [
        { role: "Artist", name: "Herman Suede", detail: "Ghanaian Afrobeats / Afrosounds artist." },
        { role: "Producer", name: "Shadxw", detail: "Producer credit on the public Audiomack release." },
        { role: "Video director", name: "Director Abass", detail: "Video credit reported by Beatznation." },
        { role: "Mix and master", name: "MikeMillzOnEm", detail: "Technical credit reported by Beatznation." },
      ],
      sources: [
        HS_SOURCES.yfm,
        { label: "Beatznation", url: "https://beatznation.com/Videos/video-herman-suede-meant-for-you" },
        { label: "Audiomack release", url: "https://audiomack.com/hermansuede/song/meant-for-you" },
      ],
    },

    "one-by-one": {
      lede: "The 2020 original about meeting someone at a party and taking love “one step at a time.”",
      paragraphs: [
        "Audiomack's own description says: “In ONE BY ONE, Herman sings about his experience of running into a beautiful girl at a party and his desire to provide her with his undivided attention, taking it one step at a time.”",
        "The track was released on 12 August 2020, produced by S.Kool Beatz and listed under Bitter Sweet. The Native describes it as a romantic bop with mostly English lyrics and some Ga lines.",
        "The video was directed by Ghanaian filmmaker Director Abass and called “the perfect ode to a new love” by Unorthodox Reviews.",
      ],
      people: [
        { role: "Artist", name: "Herman Suede", detail: "Ghanaian Afrobeats / Afrosounds artist." },
        { role: "Producer", name: "S.Kool Beatz", detail: "Producer credit on the public Audiomack release." },
        { role: "Video director", name: "Director Abass", detail: "Director of the “One By One” video, per Unorthodox Reviews." },
      ],
      sources: [
        { label: "Audiomack release", url: "https://audiomack.com/hermansuede/song/one-by-one" },
        { label: "The NATIVE", url: "https://thenativemag.com/songs-day-new-music-cracker-mallo-fireboy-dml-shope/" },
        { label: "Video review", url: "https://unorthodoxreviews.com/herman-suede-one-by-one-video" },
      ],
    },

    "medawase": {
      people: [
        { role: "Artist", name: "Herman Suede", detail: "Ghanaian Afrobeats / Afrosounds artist." },
        { role: "Featured artist", name: "Navio", detail: "Featured credit on the public Audiomack release." },
        { role: "Producer", name: "Yung D3mz", detail: "Producer credit on the public Audiomack release." },
      ],
    },

    "all-over-v-feat-asi": {
      people: [
        { role: "Artist", name: "Herman Suede", detail: "Ghanaian Afrobeats / Afrosounds artist." },
        { role: "Featured artist", name: "Asi", detail: "Featured credit on the public Audiomack release." },
        { role: "Producer", name: "MikeMillzonEm", detail: "Producer credit on the public Audiomack release." },
      ],
    },

    "knock-knock": {
      people: [
        { role: "Artist", name: "Herman Suede", detail: "Ghanaian Afrobeats / Afrosounds artist." },
        { role: "Featured artist", name: "RJZ", detail: "Featured credit on the public Audiomack release; named in coverage of the debut EP era." },
        { role: "Producer", name: "Shadxw Beats", detail: "Producer credit on the public Audiomack release." },
      ],
    },

    "be-mine": {
      lede: "The break-out single that first drew wide attention to Herman Suede at age 15.",
      paragraphs: [
        "Unorthodox Reviews says Herman Suede “first caught the attention of music lovers at the age of 15 with his break-out single ‘Be Mine’.” No published song-by-song account is included here, so this panel does not add a meaning beyond that documented milestone.",
      ],
      sources: [HS_SOURCES.bitterSweet],
    },
  },
};

window.HERMAN_STORIES.tracks["one-by-one-ii-1"] = window.HERMAN_STORIES.tracks["one-by-one-ii"];
window.HERMAN_STORIES.tracks["kumbaya-1"] = window.HERMAN_STORIES.tracks["kumbaya"];

/* Listening clues: a factual teaser before playback, its sourced payoff after 30s.
   The clue never states an unsourced meaning — it points to something verifiable. */
window.HERMAN_HOOKS = {
  "she-get-5103344": {
    clue: "He returned after time away for his studies. Listen for the language he chose for the comeback.",
    payoff: "Ga. Music Arena GH reports Ga vocals over indigenous percussion and synth-driven drums and bass; the lyric even names Dansoman.",
  },
  "one-by-one-ii": {
    clue: "A signature love song comes back with a second voice. Can you hear who joins?",
    payoff: "Sierra Leonean singer The Therapist. Groove Africa calls it the pair’s second collaboration after “Gobe.”",
  },
  "kumbaya-we-dey-remix": {
    clue: "A 2022 faith song returns under a different label and a different tempo language.",
    payoff: "Audiomack tags the 2024 remix Afro-House and Dance with an Electronic genre, credited to Herman Suede and We Dey on Lekke Records.",
  },
  "how-dare-you": {
    clue: "A festival chant is hiding inside this chorus. See if you can catch where it enters.",
    payoff: "GhanaWeb identifies it as a popular Ga chant from the Homowo festival; the visualizer also pays homage to Homowo.",
  },
  "vanilla": {
    clue: "The opening track of the 2023 EP was given one very specific word by a reviewer.",
    payoff: "Unorthodox Reviews calls it a “vibrant alté-inspired intro song”; The Replay Magazine lists Oshunda as producer.",
  },
  "lose-control": {
    clue: "A second Ghanaian artist is credited. Listen for how the duet finds its footing.",
    payoff: "Niashun joins Herman Suede. Unorthodox Reviews calls it a traditional Afrobeats love ballad; G.V Made It is credited as producer.",
  },
  "wonderful-time": {
    clue: "Two older Ghanaian sounds get a modern rewrite, with a UK voice on top.",
    payoff: "Unorthodox Reviews hears palm-wine and highlife; Benty is the UK feature, and Shazam lists Benoit Benty as a co-writer.",
  },
  "final-destination": {
    clue: "The EP closes on the track one reviewer called his most energetic performance.",
    payoff: "Unorthodox Reviews describes a heavy Amapiano-infused club banger; The Replay Magazine credits Frosh Tunes.",
  },
  "your-love": {
    clue: "Two textures sit under this romantic ballad: amapiano drums and something much more melodic.",
    payoff: "iMullar points to log drums and lead guitar riffs, and credits Skool Beatz as producer.",
  },
  "kumbaya": {
    clue: "Herman described this one as a “spiritual manifestation.” Listen for the prayer underneath it.",
    payoff: "MoreBranches reports that he prays for protection while navigating life and music; Frosh Tunes produced and Mike Mills mixed and mastered it.",
  },
  "01-naa-kwarley": {
    clue: "A name becomes a person in the visuals. Hear how the heartbreak story turns.",
    payoff: "The49thStreet describes Naa Kwarley as a serial heartbreaker in visuals directed by Abass, sung in English and Ga.",
  },
  "let-it-flow": {
    clue: "Guitar strings over a rhythm that came from across the Atlantic. Name the rhythm when it lands.",
    payoff: "Unorthodox Reviews calls it dancehall-influenced; YFM quotes Herman saying the song is about professing his feelings.",
  },
  "on-my-own": {
    clue: "Herman once called this “back to factory settings.” What had to happen first?",
    payoff: "Heartbreak. YFM places it after the breakup, and Unorthodox Reviews calls it a break-up anthem about realising unfaithfulness.",
  },
  "meant-for-you": {
    clue: "An anniversary song with four names beyond the artist in its credit line.",
    payoff: "Beatznation lists Shadxw, Director Abass, MikeMillzOnEm and executive producer HS Productions; Audiomack also credits Shadxw.",
  },
  "one-by-one": {
    clue: "A chance meeting at a party, “one step at a time.” One more language slips into the lyrics.",
    payoff: "The NATIVE notes that most lyrics are in English, with some Ga lines. Audiomack credits S.Kool Beatz as producer.",
  },
  "medawase": {
    clue: "A second artist shares this credit. Listen for the handoff.",
    payoff: "Navio is featured on the public Audiomack release, which credits Yung D3mz as producer.",
  },
  "all-over-v-feat-asi": {
    clue: "A debut-EP-era collaboration with Asi. Catch where the second voice arrives.",
    payoff: "It appears on Hi, I'm Herman, with a MikeMillzonEm production credit on Audiomack.",
  },
  "knock-knock": {
    clue: "A member of Ghana's La Meme Gang turns up on this debut-EP track.",
    payoff: "RJZ is credited on the release and named in coverage of the EP-era collaborations; Shadxw Beats is the listed producer.",
  },
  "be-mine": {
    clue: "This is the song that made people notice a fifteen-year-old. Hear why it travelled.",
    payoff: "Unorthodox Reviews calls “Be Mine” his break-out single at fifteen; Yung D3mz is the credited producer.",
  },
  "star": {
    clue: "A rap release from 2020, named alongside another early song in the same profile.",
    payoff: "Unorthodox Reviews names “Free” and “Star” together as earlier songs; Audiomack lists Shadowbeatz as producer.",
  },
  "free": {
    clue: "The other half of that pair of early songs, with Yung D3mz on the credit line.",
    payoff: "Unorthodox Reviews names “Free” beside “Star”; no published song-by-song story is included in the sources used here.",
  },
  "my-everything": {
    clue: "Three entries on the debut EP share this producer. This is one of them.",
    payoff: "Audiomack credits Yung D3mz on “My Everything,” “Medawase” and “Questions (Refix).”",
  },
  "questions-refix": {
    clue: "A refix on the debut EP. The producer's name is on the upload, but the EP's year is disputed in press.",
    payoff: "Audiomack credits Yung D3mz; published sources disagree on whether Hi, I'm Herman appeared in 2018 or 2019, so no single year is asserted.",
  },
  "muje": {
    clue: "The same engineer who mixed “Meant For You” produced this debut-EP track.",
    payoff: "Audiomack credits MikeMillzOnEm; Beatznation lists MikeMillzOnEm for mix and master on “Meant For You.”",
  },
  "the-friendzone": {
    clue: "One entry on the debut EP is self-produced. Which one is it?",
    payoff: "“The Friend Zone” — Audiomack lists Herman Suede himself as the producer.",
  },
  "pretty-mama": {
    clue: "An early single credited to the producer who worked on much of the debut-EP era.",
    payoff: "Audiomack lists Yung D3mz; no published song-by-song account is included in the sources used here.",
  },
};

window.HERMAN_HOOKS["one-by-one-ii-1"] = window.HERMAN_HOOKS["one-by-one-ii"];
window.HERMAN_HOOKS["kumbaya-1"] = window.HERMAN_HOOKS["kumbaya"];
