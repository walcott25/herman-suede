/* ============================================================
   Herman Suede — real catalogue player
   Data: songs.js (Audiomack artist metadata + signed stream URLs)
   ============================================================ */

(function () {
  'use strict';

  document.documentElement.classList.add('js');

  const catalogue = window.HERMAN_CATALOGUE;
  const songs = (catalogue && Array.isArray(catalogue.songs)) ? catalogue.songs : [];
  if (!songs.length) {
    document.getElementById('trackTitle').textContent = 'No tracks loaded';
    return;
  }

  const $ = (id) => document.getElementById(id);
  const audio = $('audio');
  const waveform = $('waveform');
  const barsEl = $('bars');
  const ruler = $('ruler');
  const gridlines = $('gridlines');
  const playhead = $('playhead');
  const trackList = $('trackList');
  const search = $('search');
  const toastEl = $('toast');
  const playerBg = $('playerBg');
  const storyData = window.HERMAN_STORIES || { artist: {}, albums: {}, tracks: {} };
  const hooks = window.HERMAN_HOOKS || {};
  const portfolio = window.HERMAN_PORTFOLIO || null;
  const storyCard = $('storyCard');
  const storyLock = $('storyLock');
  const storyBody = $('storyBody');
  const storyStatus = $('storyStatus');
  const storyLockMeter = $('storyLockMeter');
  const storyLockFill = $('storyLockFill');
  const lockTrackTitle = $('lockTrackTitle');
  const storyKicker = $('storyKicker');
  const storyTitle = $('storyTitle');
  const storyLede = $('storyLede');
  const storyCopy = $('storyCopy');
  const storySources = $('storySources');
  const storyPeople = $('storyPeople');
  const hookLabel = $('hookLabel');
  const hookText = $('hookText');
  const hookChip = $('hookChip');
  const galleryGrid = $('galleryGrid');
  const lightbox = $('lightbox');
  const STORY_THRESHOLD = 30;

  /* "She Get" is the gated release. The key is 30 real seconds of "Be Mine",
     documented by Unorthodox Reviews as his break-out single. */
  const SIGNATURE_SLUG = 'be-mine';
  const GATED_SLUG = 'she-get-5103344';
  const GATE_THRESHOLD = 30;
  const GATE_KEY = 'hs-she-get-unlocked'; /* legacy key, cleared on every load */
  const signatureIndex = songs.findIndex((song) => song.slug === SIGNATURE_SLUG);
  const gatedIndex = songs.findIndex((song) => song.slug === GATED_SLUG);
  const signatureSong = signatureIndex >= 0 ? songs[signatureIndex] : null;
  const gatedSong = gatedIndex >= 0 ? songs[gatedIndex] : null;
  const signaturePlayButtons = [];

  let currentIndex = 0;
  let playing = false;
  let muted = false;
  let currentTime = 0;
  let rafId = null;
  let sortMode = 'date';
  let query = '';
  let toastTimer = null;
  let storySeconds = 0;
  let lastAudioTime = 0;
  let gateSeconds = 0;
  let sheGetUnlocked = false;
  let motionReduced = false;
  try { motionReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (err) { motionReduced = false; }
  const unlockedSlugs = new Set();
  const barEls = [];
  const rowEls = [];

  function currentSong() { return songs[currentIndex]; }
  function durationOf(song) {
    const d = (audio && isFinite(audio.duration) && audio.duration > 0) ? audio.duration : Number(song.duration || 0);
    return Math.max(1, Math.floor(d));
  }

  function fmtTime(seconds) {
    const s = Math.max(0, Math.floor(Number(seconds) || 0));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }

  function fmtPlays(value) {
    const n = Number(value) || 0;
    if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
    if (n >= 1000) return (n / 1000).toFixed(n >= 10000 ? 0 : 1) + 'K';
    return String(n);
  }

  function fmtDate(unix) {
    const n = Number(unix);
    if (!n) return '—';
    const d = new Date(n * 1000);
    if (isNaN(d.getTime())) return '—';
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function node(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text != null) el.textContent = text;
    return el;
  }

  function collaboratorsOf(song) {
    const raw = String(song.artist || '').replace(/^Herman\s*\$?uede\s*/i, '');
    if (!raw) return [];
    return raw.split(/\s*(?:,|&|\band\b)\s*/i).map((part) => part.trim()).filter(Boolean);
  }

  function storyFor(song) {
    const specific = (storyData.tracks && storyData.tracks[song.slug]) || {};
    const albumStory = song.album && storyData.albums ? storyData.albums[song.album] : null;
    const released = fmtDate(song.released);
    const genre = song.genre ? String(song.genre).toLowerCase() : 'release';
    const albumLine = song.album ? ' from ' + song.album : '';
    const artistSources = (storyData.artist && storyData.artist.sources) || [];
    const artistDetail = (storyData.artist && storyData.artist.detail) || 'Ghanaian Afrobeats / Afrosounds artist.';
    const albumSources = albumStory && albumStory.sources ? albumStory.sources : [];
    const albumParagraphs = albumStory && albumStory.paragraphs ? albumStory.paragraphs : [];
    const defaultSources = [
      { label: 'Audiomack release', url: song.url },
      { label: 'Artist page', url: 'https://audiomack.com/hermansuede' },
    ];
    const paragraphs = albumParagraphs.slice();
    if (specific.paragraphs) {
      specific.paragraphs.forEach((paragraph) => paragraphs.push(paragraph));
    } else {
      paragraphs.push(
        'The documented release details are straightforward: released ' + released + ', listed as ' + genre + ', with ' + fmtPlays(song.plays) + ' plays on the public Audiomack release when this page was built.',
        'A song-by-song written account is not included in the published sources used here, so this panel does not assign a meaning to the track. Use the official link below to hear it on Audiomack.'
      );
    }
    const seenSources = {};
    const sources = defaultSources.concat(albumSources, artistSources, specific.sources || []).filter((source) => {
      if (!source || !source.url || seenSources[source.url]) return false;
      seenSources[source.url] = true;
      return true;
    });

    return {
      title: specific.title || song.title,
      lede: specific.lede || '“' + song.title + '” is a ' + genre + ' release' + albumLine + ', published to Herman Suede’s Audiomack account on ' + released + '.',
      paragraphs: paragraphs,
      people: specific.people || [
        { role: 'Artist', name: 'Herman Suede', detail: artistDetail },
        { role: 'Producer', name: song.producer || 'Not listed on Audiomack', detail: song.producer ? 'Credited on the public Audiomack release.' : 'Audiomack shows no producer credit for this upload.' },
      ].concat(collaboratorsOf(song).map((name) => ({
        role: 'Featured artist',
        name: name,
        detail: 'Named alongside Herman Suede on the public Audiomack release.',
      }))),
      sources: sources,
    };
  }

  function hookFor(song) {
    const h = hooks[song.slug] || {};
    const albumLine = song.album ? ' on ' + song.album : '';
    return {
      clue: h.clue || 'This ' + (song.genre || 'release') + ' entry' + albumLine + ' has one documented detail waiting in the credits. Listen first — the story panel explains what is actually known.',
      payoff: h.payoff || 'Audiomack lists ' + (song.producer ? song.producer + ' as producer' : 'no producer credit for this upload') + ' and ' + fmtDate(song.released) + ' as the upload date. No published song-by-song account is used here.',
    };
  }

  function renderHook(song, unlocked) {
    if (!hookText) return;
    const h = hookFor(song);
    hookLabel.textContent = unlocked
      ? 'Payoff · now revealed, sourced below'
      : 'Clue ' + String(currentIndex + 1).padStart(2, '0') + ' · before you hear the story';
    hookText.textContent = unlocked ? h.payoff : h.clue;
    hookChip.textContent = unlocked ? 'Revealed ↓' : 'Payoff after 30s';
    $('hookCard').classList.toggle('revealed', unlocked);
  }

  function renderSources(list) {
    storySources.innerHTML = '';
    storySources.appendChild(node('p', 'story-mini-label', 'Sources'));
    (list || []).forEach((source) => {
      if (!source || !source.url) return;
      const link = node('a', 'source-link', (source.label || 'Source') + ' ↗');
      link.href = source.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      storySources.appendChild(link);
    });
  }

  function renderPeople(list) {
    storyPeople.innerHTML = '';
    (list || []).forEach((person) => {
      if (!person) return;
      const row = node('div', 'story-person');
      row.appendChild(node('span', 'story-person-role', person.role || 'Credit'));
      row.appendChild(node('strong', 'story-person-name', person.name || '—'));
      if (person.detail) row.appendChild(node('span', 'story-person-detail', person.detail));
      storyPeople.appendChild(row);
    });
  }

  function renderStory(song) {
    const story = storyFor(song);
    storyKicker.textContent = 'The story behind ' + song.title;
    storyTitle.textContent = story.title;
    storyLede.textContent = story.lede;
    storyCopy.innerHTML = '';
    (story.paragraphs || []).forEach((paragraph) => {
      storyCopy.appendChild(node('p', '', paragraph));
    });
    renderPeople(story.people);
    renderSources(story.sources);
  }

  function updateStoryLock() {
    const song = currentSong();
    lockTrackTitle.textContent = song.title;
    if (unlockedSlugs.has(song.slug)) {
      storyCard.classList.add('unlocked');
      storyLock.hidden = true;
      storyBody.hidden = false;
      storyStatus.textContent = 'Story unlocked';
      storyStatus.classList.add('tag-ok');
      renderHook(song, true);
      renderStory(song);
      return;
    }
    renderHook(song, false);
    const shown = Math.min(STORY_THRESHOLD, Math.floor(storySeconds));
    storyCard.classList.remove('unlocked');
    storyLock.hidden = false;
    storyBody.hidden = true;
    storyStatus.textContent = 'Listen ' + fmtTime(shown) + ' / ' + fmtTime(STORY_THRESHOLD);
    storyStatus.classList.remove('tag-ok');
    storyLockFill.style.width = (shown / STORY_THRESHOLD * 100).toFixed(1) + '%';
    storyLockMeter.setAttribute('aria-valuenow', String(shown));
    storyLockMeter.setAttribute('aria-valuetext', fmtTime(shown) + ' of ' + fmtTime(STORY_THRESHOLD) + ' listened');
  }

  function noteListening() {
    if (!playing || !audio || !isFinite(audio.currentTime)) return;
    const t = audio.currentTime;
    const delta = t - lastAudioTime;
    if (delta > 0 && delta < 1.5) storySeconds += delta;
    lastAudioTime = t;
    if (storySeconds >= STORY_THRESHOLD && !unlockedSlugs.has(currentSong().slug)) {
      unlockedSlugs.add(currentSong().slug);
      updateStoryLock();
      toast('Story unlocked for ' + currentSong().title + ' — scroll to “Behind the song”.', 3600);
    } else if (!unlockedSlugs.has(currentSong().slug)) {
      updateStoryLock();
    }
    if (!sheGetUnlocked && signatureSong && currentSong().slug === signatureSong.slug && delta > 0 && delta < 1.5) {
      gateSeconds += delta;
      if (gateSeconds >= GATE_THRESHOLD) unlockSheGet();
      else updateGate();
    }
  }

  /* ---------- She Get listening gate ---------- */
  function clearLegacyGateFlag() {
    try { window.localStorage.removeItem(GATE_KEY); } catch (err) { /* storage may be blocked on file:// */ }
    try { window.sessionStorage.removeItem(GATE_KEY); } catch (err) { /* ignore */ }
  }

  function isGated(song) {
    return !!gatedSong && !!song && song.slug === gatedSong.slug && !sheGetUnlocked;
  }

  function gateDenied() {
    const key = signatureSong ? '“' + signatureSong.title + '”' : 'the signature song';
    toast('She Get is locked — play 30 seconds of ' + key + ' to unlock it.', 4600);
    const card = $('gateCard');
    if (card) card.scrollIntoView({ behavior: motionReduced ? 'auto' : 'smooth', block: 'center' });
  }

  function updateGate() {
    const card = $('gateCard');
    if (!card || !gatedSong || !signatureSong) return;
    const shown = Math.min(GATE_THRESHOLD, Math.floor(gateSeconds));
    const value = sheGetUnlocked ? GATE_THRESHOLD : shown;

    card.classList.toggle('unlocked', sheGetUnlocked);
    $('gateStatus').textContent = sheGetUnlocked ? 'Unlocked' : 'Locked';
    $('gateStatus').classList.toggle('tag-ok', sheGetUnlocked);
    $('gateKicker').textContent = sheGetUnlocked ? 'Listening gate · complete' : 'Listening gate · signature song';
    $('gateHeading').textContent = sheGetUnlocked ? 'She Get is ready to play' : 'Listen to unlock She Get';
    $('gateCopy').textContent = sheGetUnlocked
      ? 'You listened to 30 seconds of “' + signatureSong.title + '”. “She Get” is unlocked for this visit — play it here or from the catalogue below.'
      : 'Play 30 seconds of “' + signatureSong.title + '”, the break-out single from Herman Suede’s early catalogue. The lock resets when the page reloads.';
    $('gateFill').style.width = (value / GATE_THRESHOLD * 100).toFixed(1) + '%';
    $('gateMeter').setAttribute('aria-valuenow', String(value));
    $('gateMeter').setAttribute('aria-valuetext', value + ' of ' + GATE_THRESHOLD + ' seconds listened');
    $('gateProgressLabel').textContent = sheGetUnlocked ? '0:30 listened · unlocked' : fmtTime(shown) + ' / ' + fmtTime(GATE_THRESHOLD) + ' listened';
    $('gateLock').textContent = sheGetUnlocked ? '\u2713' : '\u{1F512}';
    $('gateArt').src = sheGetUnlocked ? (gatedSong.image || '') : (signatureSong.image || '');
    $('gateArt').alt = sheGetUnlocked ? gatedSong.title + ' artwork' : signatureSong.title + ' artwork';
    $('gatePlay').hidden = sheGetUnlocked;
    $('gatePlay').innerHTML = '<span aria-hidden="true">&#9654;</span> ' + (gateSeconds > 0 ? 'Resume signature song' : 'Play signature song');
    $('gateOpen').hidden = !sheGetUnlocked;
    $('heroPlay').innerHTML = '<span aria-hidden="true">&#9654;</span> ' + (sheGetUnlocked ? 'Play latest release' : 'Play signature song');

    signaturePlayButtons.forEach((entry) => {
      const locked = isGated(songs[entry.index]);
      entry.el.textContent = locked ? '\u{1F512}' : 'Play';
      entry.el.classList.toggle('locked', locked);
      entry.el.setAttribute('aria-label', locked
        ? 'She Get is locked — listen to ' + signatureSong.title + ' to unlock'
        : 'Play ' + songs[entry.index].title);
    });
  }

  function unlockSheGet() {
    if (sheGetUnlocked) return;
    sheGetUnlocked = true;
    gateSeconds = GATE_THRESHOLD;
    updateGate();
    renderList();
    toast('She Get unlocked — 30 seconds of “' + signatureSong.title + '” heard. Play it now.', 4600);
  }

  function appendSources(container, list) {
    (list || []).forEach((source) => {
      if (!source || !source.url) return;
      const link = node('a', 'source-link', (source.label || 'Source') + ' ↗');
      link.href = source.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      container.appendChild(link);
    });
  }

  function bioCard(title, tagText) {
    const card = node('section', 'bio-card');
    const head = node('div', 'bio-card-head');
    head.appendChild(node('h3', '', title));
    if (tagText) head.appendChild(node('span', 'tag', tagText));
    const body = node('div', 'bio-card-body');
    card.append(head, body);
    return { card: card, body: body };
  }

  function renderPortfolio() {
    if (!portfolio || !$('bioTop')) return;
    const p = portfolio.profile;
    const top = $('bioTop');
    const features = $('bioFeatures');
    const ledger = $('bioSources');
    top.innerHTML = '';
    features.innerHTML = '';
    ledger.innerHTML = '';

    const profileCard = node('article', 'bio-profile-card');
    const portraitWrap = node('div', 'bio-portrait-wrap');
    const portrait = node('img', 'bio-portrait');
    portrait.src = p.portrait || 'Herman-4.png';
    portrait.alt = p.name || 'Herman Suede';
    portraitWrap.appendChild(portrait);
    portraitWrap.appendChild(node('span', 'bio-portrait-tag', 'Real artist image'));

    const profileBody = node('div', 'bio-profile-body');
    profileBody.appendChild(node('p', 'overline', p.role || 'Ghanaian artist'));
    profileBody.appendChild(node('h3', '', p.name || 'Herman Suede'));
    profileBody.appendChild(node('p', 'bio-real-name', 'Born ' + (p.realName || 'Jason Herman Bortei-Doku') + ' · ' + (p.born || '21 November 2002')));
    profileBody.appendChild(node('p', 'bio-summary', p.summary || ''));

    const stats = node('div', 'bio-stats');
    (p.stats || []).forEach((stat) => {
      const item = node('div', 'bio-stat');
      const value = node('strong', '', stat.value);
      value.dataset.count = stat.value;
      item.appendChild(value);
      item.appendChild(node('span', '', stat.label));
      item.appendChild(node('small', '', stat.detail));
      stats.appendChild(item);
    });
    profileBody.appendChild(stats);
    profileCard.append(portraitWrap, profileBody);
    top.appendChild(profileCard);

    const factsCard = bioCard('At a glance', 'Documented');
    (p.facts || []).forEach((fact) => {
      const row = node('div', 'bio-fact');
      row.appendChild(node('span', '', fact.label));
      row.appendChild(node('strong', '', fact.value));
      factsCard.body.appendChild(row);
    });
    top.appendChild(factsCard.card);

    const timelineCard = bioCard('A documented timeline', 'No guessed dates');
    const timeline = node('div', 'bio-timeline');
    (portfolio.timeline || []).forEach((item) => {
      const row = node('article', 'timeline-item');
      row.appendChild(node('span', 'timeline-year', item.year));
      const copy = node('div', 'timeline-copy');
      copy.appendChild(node('h4', '', item.title));
      copy.appendChild(node('p', '', item.text));
      const sources = node('div', 'bio-inline-sources');
      appendSources(sources, item.sources);
      copy.appendChild(sources);
      row.appendChild(copy);
      timeline.appendChild(row);
    });
    timelineCard.body.appendChild(timeline);
    features.appendChild(timelineCard.card);

    const soundCard = bioCard('The sound', 'Six threads');
    (portfolio.sounds || []).forEach((sound) => {
      const item = node('div', 'sound-item');
      item.appendChild(node('h4', '', sound.name));
      item.appendChild(node('p', '', sound.text));
      const link = node('a', 'sound-source', 'Source ↗');
      link.href = sound.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      item.appendChild(link);
      soundCard.body.appendChild(item);
    });
    features.appendChild(soundCard.card);

    const signatureCard = bioCard('Signature releases', 'Play from here');
    (portfolio.signatureTitles || []).forEach((title) => {
      const index = songs.findIndex((song) => song.title.toLowerCase() === String(title).toLowerCase());
      if (index < 0) return;
      const song = songs[index];
      const row = node('div', 'signature-row');
      const art = node('img', 'signature-art');
      art.src = song.image || '';
      art.alt = '';
      const text = node('div', 'signature-text');
      text.appendChild(node('strong', '', song.title));
      text.appendChild(node('small', '', song.artist));
      const actions = node('div', 'signature-actions');
      const play = node('button', 'btn-green signature-play', isGated(song) ? '\u{1F512}' : 'Play');
      play.type = 'button';
      play.classList.toggle('locked', isGated(song));
      play.setAttribute('aria-label', isGated(song)
        ? 'She Get is locked — listen to ' + signatureSong.title + ' to unlock'
        : 'Play ' + song.title);
      signaturePlayButtons.push({ index: index, el: play });
      play.addEventListener('click', () => {
        if (isGated(song)) { gateDenied(); return; }
        loadTrack(index, true);
        document.getElementById('track').scrollIntoView({ behavior: motionReduced ? 'auto' : 'smooth', block: 'start' });
        setStep(1);
      });
      const open = node('a', 't-text', 'Open ↗');
      open.href = song.url;
      open.target = '_blank';
      open.rel = 'noopener noreferrer';
      open.setAttribute('aria-label', 'Open ' + song.title + ' on Audiomack');
      actions.append(play, open);
      row.append(art, text, actions);
      signatureCard.body.appendChild(row);
    });
    features.appendChild(signatureCard.card);

    const influenceCard = bioCard('Named influences', 'From published interviews');
    const chips = node('div', 'influence-chips');
    (portfolio.influences || []).forEach((name) => chips.appendChild(node('span', 'influence-chip', name)));
    influenceCard.body.appendChild(chips);
    influenceCard.body.appendChild(node('p', 'bio-card-note', 'Listed in Citi Newsroom and Unorthodox Reviews profiles; this is reported influence, not a claim of collaboration.'));
    features.appendChild(influenceCard.card);

    const recognitionCard = bioCard('Recognition', 'Selected');
    (portfolio.recognition || []).forEach((item) => {
      const row = node('div', 'recognition-item');
      row.appendChild(node('h4', '', item.title));
      row.appendChild(node('p', '', item.text));
      const link = node('a', 'sound-source', 'Source ↗');
      link.href = item.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      row.appendChild(link);
      recognitionCard.body.appendChild(row);
    });
    features.appendChild(recognitionCard.card);

    ledger.appendChild(node('p', 'story-mini-label', 'Published sources used for this portfolio'));
    appendSources(ledger, portfolio.sources);
  }

  /* ---------- In his own words: editorial quote story ---------- */
  function renderQuoteStory() {
    const holder = $('quoteStory');
    if (!holder || !portfolio || !Array.isArray(portfolio.quotes) || !portfolio.quotes.length) return;
    holder.innerHTML = '';

    const head = node('div', 'quote-story-head');
    const heading = node('div');
    heading.appendChild(node('p', 'overline', 'In his own words'));
    heading.appendChild(node('h3', '', 'The voice behind the catalogue'));
    head.appendChild(heading);
    head.appendChild(node('p', 'quote-story-intro', 'Three moments from published interviews — the family around the music, the feeling behind a project, and the prayer inside a song. Every line links to where it was actually said.'));
    holder.appendChild(head);

    const track = node('div', 'quote-track');
    portfolio.quotes.forEach((quote, index) => {
      const chapter = node('article', 'quote-chapter' + (index % 2 ? ' reverse' : ''));
      chapter.appendChild(node('span', 'quote-chapter-num', String(index + 1).padStart(2, '0')));

      const media = node('figure', 'quote-media');
      const img = node('img');
      const fallback = portfolio.gallery && portfolio.gallery[index] ? portfolio.gallery[index].src : '';
      img.src = quote.image || fallback;
      img.alt = quote.imageCaption || quote.source || 'Herman Suede';
      img.loading = 'lazy';
      img.decoding = 'async';
      media.appendChild(img);
      if (quote.imageCaption) media.appendChild(node('figcaption', '', quote.imageCaption));
      chapter.appendChild(media);

      const body = node('div', 'quote-body');
      body.appendChild(node('span', 'quote-mark', '\u201C'));
      body.appendChild(node('blockquote', 'quote-text', quote.text));
      const attribution = node('div', 'quote-attribution');
      attribution.appendChild(node('span', 'quote-source-name', quote.source || 'Published interview'));
      if (quote.url) {
        const link = node('a', 'source-link', 'Read the source \u2197');
        link.href = quote.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        attribution.appendChild(link);
      }
      body.appendChild(attribution);
      chapter.appendChild(body);
      track.appendChild(chapter);
    });
    holder.appendChild(track);
  }

  /* ---------- Image gallery + lightbox ---------- */
  let galleryItems = [];
  let lightboxIndex = 0;
  let lastFocused = null;

  function renderGallery() {
    if (!galleryGrid || !portfolio || !Array.isArray(portfolio.gallery)) return;
    galleryItems = portfolio.gallery;
    galleryGrid.innerHTML = '';
    galleryItems.forEach((item, index) => {
      const figure = node('figure', 'gallery-item' + (index === 0 ? ' featured' : ''));
      const button = node('button', 'gallery-open');
      button.type = 'button';
      button.setAttribute('aria-label', 'View larger image — ' + item.title);
      const img = node('img');
      img.src = item.src;
      img.alt = item.title;
      img.loading = 'lazy';
      img.decoding = 'async';
      button.appendChild(img);
      button.addEventListener('click', () => openLightbox(index));
      const caption = node('figcaption');
      caption.appendChild(node('span', 'gallery-kind', item.kind || 'Image'));
      caption.appendChild(node('strong', '', item.title));
      figure.append(button, caption);
      galleryGrid.appendChild(figure);
    });
  }

  function showLightbox() {
    const item = galleryItems[lightboxIndex];
    if (!item) return;
    $('lightboxImg').src = item.src;
    $('lightboxImg').alt = item.title + (item.caption ? ' — ' + item.caption : '');
    $('lightboxKind').textContent = item.kind || 'Image';
    $('lightboxTitle').textContent = item.title;
    $('lightboxCaption').textContent = item.caption || '';
    const source = $('lightboxSource');
    if (item.url) {
      source.href = item.url;
      source.hidden = false;
    } else {
      source.removeAttribute('href');
      source.hidden = true;
    }
    $('lightboxCount').textContent = (lightboxIndex + 1) + ' / ' + galleryItems.length;
  }

  function openLightbox(index) {
    if (!lightbox || !galleryItems.length) return;
    lightboxIndex = (index + galleryItems.length) % galleryItems.length;
    lastFocused = document.activeElement;
    lightbox.hidden = false;
    document.body.classList.add('lightbox-open');
    showLightbox();
    $('lightboxClose').focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove('lightbox-open');
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  function stepLightbox(delta) {
    lightboxIndex = (lightboxIndex + delta + galleryItems.length) % galleryItems.length;
    showLightbox();
  }

  /* ---------- Scroll reveals + position ---------- */
  const SECTION_STEPS = { top: 1, track: 1, story: 2, about: 3, catalogue: 4, follow: 5 };
  const SECTION_LABELS = {
    top: 'Now playing', track: 'Now playing', story: 'Behind the song',
    about: 'Artist portfolio', catalogue: 'All 28 tracks', follow: 'Follow',
  };
  let scrollTick = false;

  function setupReveals() {
    const targets = [];
    const selector = '.section-head, .panel-section > .studio, .gate-card, .story-card, .bio-top > *, .quote-story-head, .quote-chapter, .bio-features > *, .gallery-head, .gallery-item, .tracklist-card, .platform-card, .return-grid > *, .footer';
    document.querySelectorAll(selector).forEach((el) => {
      if (el.classList.contains('reveal')) return;
      el.classList.add('reveal');
      targets.push(el);
    });
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -2% 0px', threshold: 0.02 });
    targets.forEach((el, index) => {
      el.style.transitionDelay = Math.min(index % 4, 3) * 55 + 'ms';
      observer.observe(el);
    });
  }

  function animateCounter(el) {
    const targetText = el.dataset.count || el.textContent.trim();
    const match = targetText.match(/^([\d.]+)([MK]?)$/);
    if (!match) { el.textContent = targetText; return; }
    const target = Number(match[1]);
    const suffix = match[2] || '';
    const decimals = (match[1].split('.')[1] || '').length;
    const duration = 950;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = (suffix ? value.toFixed(decimals) : String(Math.round(value))) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = targetText;
    };
    requestAnimationFrame(tick);
  }

  function setupCounters() {
    const counters = Array.from(document.querySelectorAll('.bio-stat strong[data-count]'));
    if (!counters.length) return;
    if (motionReduced || !('IntersectionObserver' in window)) {
      counters.forEach((el) => { el.textContent = el.dataset.count || el.textContent; });
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        animateCounter(entry.target);
      });
    }, { threshold: 0.65 });
    counters.forEach((el) => observer.observe(el));
  }

  function setupMotion() {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    motionReduced = motionQuery.matches;

    const applyPreference = (event) => {
      motionReduced = event.matches;
    };
    if (typeof motionQuery.addEventListener === 'function') motionQuery.addEventListener('change', applyPreference);
    else if (typeof motionQuery.addListener === 'function') motionQuery.addListener(applyPreference);
  }

  function updateScrollUI() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    $('scrollProgressFill').style.width = (ratio * 100).toFixed(2) + '%';
    $('toTop').classList.toggle('show', window.scrollY > 520);
    let activeId = 'top';
    document.querySelectorAll('main section[id]').forEach((section) => {
      if (section.getBoundingClientRect().top <= 140) activeId = section.id;
    });
    setStep(SECTION_STEPS[activeId] || 1);
    $('crumbCurrent').textContent = SECTION_LABELS[activeId] || 'Now playing';
    scrollTick = false;
  }

  function toast(message, duration) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), duration || 2800);
  }

  function setStep(step) {
    document.querySelectorAll('.nav-link[data-step], .mobile-nav a[data-step]').forEach((el) => {
      el.classList.toggle('active', Number(el.dataset.step) === step);
    });
  }

  /* ---------- Waveform ---------- */
  function volumeValues(song) {
    try {
      const parsed = JSON.parse(song.volume || '[]');
      if (Array.isArray(parsed) && parsed.length > 4) return parsed.map(Number);
    } catch (err) { /* fall through */ }
    return Array.from({ length: 96 }, (_, i) => 20 + Math.abs(Math.sin(i * 0.21)) * 70);
  }

  /* Decorative hero waveform uses the same real Audiomack amplitude samples. */
  function buildHeroWave(song) {
    const host = $('heroWave');
    if (!host) return;
    const values = volumeValues(song);
    const stride = Math.max(1, Math.ceil(values.length / 140));
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < values.length; i += stride) {
      const bar = document.createElement('span');
      const value = Math.max(4, Math.min(100, Number(values[i]) || 4));
      bar.style.height = value.toFixed(1) + '%';
      fragment.appendChild(bar);
    }
    host.replaceChildren(fragment);
  }

  function buildWaveform(song) {
    const duration = durationOf(song);
    ruler.innerHTML = '';
    gridlines.innerHTML = '';
    barsEl.innerHTML = '';
    barEls.length = 0;

    const step = duration > 240 ? 60 : 30;
    for (let t = 0; t <= duration; t += step) {
      const tick = document.createElement('div');
      tick.className = 'tick' + (t % 60 === 0 || t === duration ? ' major' : '');
      tick.style.left = (t / duration * 100).toFixed(3) + '%';
      if (t % 60 === 0 || t === duration) {
        const label = document.createElement('span');
        label.textContent = fmtTime(t);
        tick.appendChild(label);
      }
      ruler.appendChild(tick);

      if (t % 30 === 0 && t > 0 && t < duration) {
        const line = document.createElement('div');
        line.className = 'gridline';
        line.style.left = (t / duration * 100).toFixed(3) + '%';
        gridlines.appendChild(line);
      }
    }

    const values = volumeValues(song);
    values.forEach((value) => {
      const bar = document.createElement('span');
      bar.className = 'bar';
      const height = Math.max(3, Math.min(100, Number(value) || 3));
      bar.style.height = height.toFixed(1) + '%';
      barsEl.appendChild(bar);
      barEls.push(bar);
    });

    $('waveHint').textContent = 'Real amplitude · ' + values.length + ' samples';
    waveform.setAttribute('aria-valuemax', String(duration));
    $('miniBar').setAttribute('aria-valuemax', String(duration));
  }

  function renderProgress() {
    const song = currentSong();
    const duration = durationOf(song);
    const ratio = Math.max(0, Math.min(1, currentTime / duration));
    playhead.style.left = (ratio * 100).toFixed(3) + '%';
    $('currentTime').textContent = fmtTime(currentTime);
    $('duration').textContent = fmtTime(duration);
    $('miniTime').textContent = fmtTime(currentTime);
    $('miniDuration').textContent = fmtTime(duration);
    $('miniFill').style.width = (ratio * 100).toFixed(3) + '%';
    waveform.setAttribute('aria-valuenow', String(Math.floor(currentTime)));
    waveform.setAttribute('aria-valuetext', fmtTime(currentTime) + ' of ' + fmtTime(duration));
    $('miniBar').setAttribute('aria-valuenow', String(Math.floor(currentTime)));

    const played = Math.floor(ratio * barEls.length);
    for (let i = 0; i < barEls.length; i++) barEls[i].classList.toggle('played', i < played);
  }

  function setPlayingUI() {
    document.body.classList.toggle('playing', playing);
    const glyph = playing ? '&#10074;&#10074;' : '&#9654;';
    $('playGlyph').innerHTML = glyph;
    $('miniGlyph').innerHTML = glyph;
    $('playBtn').setAttribute('aria-label', playing ? 'Pause track' : 'Play track');
    $('miniPlay').setAttribute('aria-label', playing ? 'Pause track' : 'Play track');
  }

  /* ---------- Transport ---------- */
  function frame() {
    if (!playing) return;
    if (audio && isFinite(audio.currentTime)) {
      currentTime = Math.min(durationOf(currentSong()), audio.currentTime);
      renderProgress();
      noteListening();
    }
    rafId = requestAnimationFrame(frame);
  }

  function play() {
    if (!audio || !currentSong().stream) {
      toast('Run refresh_streams.py to renew the official stream URLs.', 4200);
      return;
    }
    if (currentTime >= durationOf(currentSong()) - 0.2) seek(0);
    lastAudioTime = audio.currentTime || 0;
    playing = true;
    setPlayingUI();
    audio.muted = muted;
    const result = audio.play();
    if (result && typeof result.catch === 'function') {
      result.catch(() => {
        playing = false;
        setPlayingUI();
        toast('Playback was blocked. Click play again, or refresh the stream URLs.', 4200);
      });
    }
    if (!rafId) rafId = requestAnimationFrame(frame);
  }

  function pause() {
    if (audio) audio.pause();
    playing = false;
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    setPlayingUI();
  }

  function togglePlay() { playing ? pause() : play(); }

  function seek(time) {
    const target = Math.max(0, Math.min(durationOf(currentSong()), Number(time) || 0));
    currentTime = target;
    lastAudioTime = target;
    if (audio) {
      try { audio.currentTime = target; } catch (err) { /* metadata not ready yet */ }
    }
    renderProgress();
  }

  /* ---------- Track loading ---------- */
  function loadTrack(index, autoplay) {
    const song = songs[(index + songs.length) % songs.length];
    if (!song) return false;
    if (isGated(song)) { gateDenied(); return false; }
    currentIndex = (index + songs.length) % songs.length;
    if (playing || autoplay) pause();

    audio.src = song.stream || '';
    audio.load();
    currentTime = 0;

    $('trackTitle').textContent = song.title;
    $('trackArtist').textContent = song.artist;
    $('trackArt').src = song.image || '';
    $('trackArt').alt = song.title + ' artwork';
    $('trackFormat').textContent = (song.album || song.genre || 'Audiomack').toUpperCase();

    $('detailTitle').textContent = song.title;
    $('detailArtist').textContent = song.artist;
    $('detailArt').src = song.image || '';
    $('detailArt').alt = song.title + ' artwork';
    $('detailAlbum').textContent = song.album || 'Single';
    $('detailReleased').textContent = fmtDate(song.released);
    $('detailProducer').textContent = song.producer || '—';
    $('detailGenre').textContent = song.genre ? song.genre.charAt(0).toUpperCase() + song.genre.slice(1) : '—';
    $('detailPlays').textContent = fmtPlays(song.plays) + ' plays';

    $('trackLink').href = song.url;
    $('trackLink').setAttribute('aria-label', 'Open on Audiomack — ' + song.title);
    $('detailLink').href = song.url;
    $('detailLink').setAttribute('aria-label', 'Open this track — ' + song.title + ' on Audiomack');
    $('miniLink').href = song.url;
    $('miniLink').setAttribute('aria-label', 'Open track — ' + song.title + ' on Audiomack');
    $('miniTitle').textContent = song.title;
    $('miniArtist').textContent = song.artist;
    $('miniArt').src = song.image || '';
    $('miniArt').alt = '';

    const artUrl = String(song.image || 'Herman-4.png').replace(/"/g, '%22');
    playerBg.style.backgroundImage = 'url("' + artUrl + '")';
    buildHeroWave(song);

    storySeconds = 0;
    lastAudioTime = 0;
    updateStoryLock();

    buildWaveform(song);
    renderProgress();
    rowEls.forEach((row) => row.classList.toggle('current', Number(row.dataset.index) === currentIndex));

    if (autoplay) {
      play();
      toast('Clue · ' + hookFor(song).clue, 4200);
    } else toast('Loaded: ' + song.title, 1800);
    return true;
  }

  function stepTrack(direction) {
    let index = currentIndex;
    for (let n = 0; n < songs.length; n++) {
      index = (index + direction + songs.length) % songs.length;
      if (!isGated(songs[index])) { loadTrack(index, true); return; }
    }
  }

  function toggleMute() {
    muted = !muted;
    if (audio) audio.muted = muted;
    $('muteBtn').setAttribute('aria-pressed', String(muted));
    $('miniMute').setAttribute('aria-pressed', String(muted));
    const glyph = muted ? '&#128263;' : '&#128266;';
    $('muteGlyph').innerHTML = glyph;
    $('miniMuteGlyph').innerHTML = glyph;
    toast(muted ? 'Audio muted.' : 'Audio on.', 1500);
  }

  /* ---------- Catalogue list ---------- */
  function sortedSongs() {
    const q = query.trim().toLowerCase();
    const list = songs.map((song, index) => ({ song, index })).filter(({ song }) => {
      if (!q) return true;
      return [song.title, song.artist, song.album, song.genre]
        .some((value) => String(value || '').toLowerCase().includes(q));
    });
    if (sortMode === 'plays') list.sort((a, b) => Number(b.song.plays) - Number(a.song.plays));
    if (sortMode === 'title') list.sort((a, b) => a.song.title.localeCompare(b.song.title));
    return list;
  }

  function renderList() {
    const list = sortedSongs();
    trackList.innerHTML = '';
    rowEls.length = 0;
    if (!list.length) {
      const empty = document.createElement('div');
      empty.className = 'empty-row';
      empty.textContent = 'No tracks match “' + query + '”.';
      trackList.appendChild(empty);
    }

    list.forEach(({ song, index }, position) => {
      const row = document.createElement('div');
      row.className = 'track-row' + (index === currentIndex ? ' current' : '');
      row.dataset.index = String(index);

      const num = document.createElement('span');
      num.className = 'row-num';
      num.textContent = String(position + 1).padStart(2, '0');

      const titleCell = document.createElement('span');
      titleCell.className = 'row-title';
      const play = document.createElement('button');
      play.type = 'button';
      play.className = 'row-play';
      const locked = isGated(song);
      if (locked) row.classList.add('locked-row');
      play.textContent = locked ? '\u{1F512}' : '▶';
      play.classList.toggle('locked', locked);
      play.setAttribute('aria-label', locked
        ? 'She Get is locked — listen to ' + signatureSong.title + ' to unlock'
        : 'Play ' + song.title);
      play.addEventListener('click', (event) => {
        event.stopPropagation();
        if (isGated(song)) { gateDenied(); return; }
        loadTrack(index, true);
      });
      const art = document.createElement('img');
      art.className = 'row-art';
      art.src = song.image || '';
      art.alt = '';
      const text = document.createElement('span');
      const strong = document.createElement('strong');
      strong.textContent = song.title;
      const small = document.createElement('small');
      small.textContent = song.artist;
      text.append(strong, small);
      titleCell.append(play, art, text);

      const album = document.createElement('span');
      album.className = 'row-album';
      album.textContent = song.album || (song.genre ? song.genre : '—');

      const time = document.createElement('span');
      time.className = 'row-time';
      time.textContent = fmtTime(song.duration);

      const link = document.createElement('a');
      link.className = 'row-link';
      link.href = song.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Open ↗';
      link.setAttribute('aria-label', 'Open ' + song.title + ' on Audiomack');
      link.addEventListener('click', (event) => event.stopPropagation());

      row.append(num, titleCell, album, time, link);
      row.addEventListener('click', () => {
        if (isGated(song)) { gateDenied(); return; }
        loadTrack(index, true);
      });
      trackList.appendChild(row);
      rowEls.push(row);
    });

    $('listFoot').textContent = 'Showing ' + list.length + ' of ' + songs.length + ' tracks.';
  }

  /* ---------- Pointer scrubbing ---------- */
  function seekFromPointer(event, el) {
    const rect = el.getBoundingClientRect();
    if (!rect.width) return;
    const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    seek(ratio * durationOf(currentSong()));
  }

  function wireScrub(el) {
    let active = false;
    el.addEventListener('pointerdown', (event) => {
      active = true;
      try { el.setPointerCapture(event.pointerId); } catch (err) { /* ignore */ }
      seekFromPointer(event, el);
    });
    el.addEventListener('pointermove', (event) => { if (active) seekFromPointer(event, el); });
    el.addEventListener('pointerup', () => { active = false; });
    el.addEventListener('pointercancel', () => { active = false; });
    el.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); seek(currentTime - 5); }
      if (event.key === 'ArrowRight') { event.preventDefault(); seek(currentTime + 5); }
      if (event.key === 'Home') { event.preventDefault(); seek(0); }
      if (event.key === 'End') { event.preventDefault(); seek(durationOf(currentSong())); }
    });
  }

  /* ---------- Wiring ---------- */
  $('playBtn').addEventListener('click', togglePlay);
  $('miniPlay').addEventListener('click', togglePlay);
  $('prevTrack').addEventListener('click', () => stepTrack(-1));
  $('nextTrack').addEventListener('click', () => stepTrack(1));
  $('miniPrev').addEventListener('click', () => stepTrack(-1));
  $('miniNext').addEventListener('click', () => stepTrack(1));
  $('muteBtn').addEventListener('click', toggleMute);
  $('miniMute').addEventListener('click', toggleMute);

  $('heroPlay').addEventListener('click', () => {
    document.getElementById('track').scrollIntoView({ behavior: motionReduced ? 'auto' : 'smooth', block: 'start' });
    setStep(1);
    if (!sheGetUnlocked && signatureIndex >= 0) loadTrack(signatureIndex, true);
    else loadTrack(0, true);
  });

  $('gatePlay').addEventListener('click', () => {
    if (signatureIndex < 0) return;
    const song = currentSong();
    const resuming = song && signatureSong && song.slug === signatureSong.slug && audio &&
      audio.currentTime > 0 && (!isFinite(audio.duration) || audio.currentTime < audio.duration - 0.4);
    if (resuming) {
      lastAudioTime = audio.currentTime;
      const started = audio.play();
      if (started && typeof started.catch === 'function') started.catch(() => loadTrack(signatureIndex, true));
    } else {
      loadTrack(signatureIndex, true);
    }
    $('track').scrollIntoView({ behavior: motionReduced ? 'auto' : 'smooth', block: 'start' });
    setStep(1);
  });
  $('gateOpen').addEventListener('click', () => {
    loadTrack(0, true);
    $('track').scrollIntoView({ behavior: motionReduced ? 'auto' : 'smooth', block: 'start' });
    setStep(1);
  });

  document.querySelectorAll('a[href^="#"], .nav-link[href]').forEach((link) => {
    link.addEventListener('click', () => {
      const step = link.dataset.step;
      if (step) setStep(Number(step));
    });
  });

  search.addEventListener('input', () => { query = search.value; renderList(); });
  document.querySelectorAll('.sort-group button').forEach((button) => {
    button.addEventListener('click', () => {
      sortMode = button.dataset.sort;
      document.querySelectorAll('.sort-group button').forEach((b) => b.classList.toggle('active', b === button));
      renderList();
    });
  });

  wireScrub(waveform);
  wireScrub($('miniBar'));

  $('lightboxClose').addEventListener('click', closeLightbox);
  $('lightboxPrev').addEventListener('click', () => stepLightbox(-1));
  $('lightboxNext').addEventListener('click', () => stepLightbox(1));
  lightbox.addEventListener('click', (event) => { if (event.target === lightbox) closeLightbox(); });
  $('toTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: motionReduced ? 'auto' : 'smooth' }));
  window.addEventListener('scroll', () => {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(updateScrollUI);
  }, { passive: true });
  window.addEventListener('resize', updateScrollUI);

  document.addEventListener('keydown', (event) => {
    if (lightbox && !lightbox.hidden) {
      if (event.key === 'Escape') { event.preventDefault(); closeLightbox(); return; }
      if (event.key === 'ArrowLeft') { event.preventDefault(); stepLightbox(-1); return; }
      if (event.key === 'ArrowRight') { event.preventDefault(); stepLightbox(1); return; }
      if (event.key === 'Tab') {
        const focusable = Array.from(lightbox.querySelectorAll('button:not([disabled]), a[href]:not([hidden])'));
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
      return;
    }
    const target = event.target;
    if (target instanceof Element && target.matches('input, textarea, select, button, a')) return;
    if (event.code === 'Space') { event.preventDefault(); togglePlay(); return; }
    const key = event.key.toLowerCase();
    if (key === 'j') { event.preventDefault(); stepTrack(1); }
    if (key === 'k') { event.preventDefault(); stepTrack(-1); }
    if (key === 'm') { event.preventDefault(); toggleMute(); }
  });

  if (audio) {
    audio.volume = 0.9;
    audio.muted = muted;
    audio.addEventListener('play', () => { playing = true; setPlayingUI(); if (!rafId) rafId = requestAnimationFrame(frame); });
    audio.addEventListener('pause', () => {
      playing = false;
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      setPlayingUI();
    });
    audio.addEventListener('loadedmetadata', renderProgress);
    audio.addEventListener('timeupdate', noteListening);
    audio.addEventListener('ended', () => {
      playing = false;
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      setPlayingUI();
      seek(0);
      toast('Track finished — choose another from the catalogue.', 3000);
    });
    audio.addEventListener('error', () => {
      toast('This stream URL has expired. Run refresh_streams.py and reload.', 5200);
    });
  }

  /* ---------- Init ---------- */
  const fetched = catalogue.fetchedAt ? new Date(catalogue.fetchedAt) : null;
  const refreshed = fetched && !isNaN(fetched.getTime())
    ? fetched.toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
    : 'recently';
  const expiry = Number(songs[0].expires || 0) * 1000;
  const expired = expiry && Date.now() > expiry;

  $('trackCountTag').textContent = songs.length + ' tracks';
  $('streamNote').textContent = expired
    ? 'Stream URLs have expired — run refresh_streams.py, then reload this page.'
    : 'Audio streams directly from Audiomack · refreshed ' + refreshed;
  $('sourceTag').textContent = expired ? 'Refresh streams' : 'Official stream';

  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    clearLegacyGateFlag();
    sheGetUnlocked = false;
    gateSeconds = 0;
    try { audio.pause(); } catch (err) { /* ignore */ }
    loadTrack(signatureIndex >= 0 ? signatureIndex : 0, false);
    updateGate();
    renderList();
  });

  clearLegacyGateFlag();
  try { window.localStorage.removeItem('hs-theme'); } catch (err) { /* ignore */ }
  sheGetUnlocked = false;
  updateGate();
  loadTrack(sheGetUnlocked || signatureIndex < 0 ? 0 : signatureIndex, false);
  renderList();
  renderPortfolio();
  renderQuoteStory();
  updateGate();
  renderGallery();
  setupReveals();
  setupMotion();
  setupCounters();
  setStep(1);
  updateScrollUI();
  if (expired) toast('Stream URLs expired — run refresh_streams.py, then reload.', 5200);
})();
