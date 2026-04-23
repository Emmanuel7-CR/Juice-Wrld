/**
 * albumsData.js
 * Full discography data for Juice WRLD.
 * Each entry maps directly to an AlbumCard component via props.
 *
 * cover      — place album art in /public/images/ and reference by filename,
 *              or swap in a remote URL. Defaults to placeholder if omitted.
 * accentColor — per-album CSS color string applied via --album-accent token.
 * tracks     — full track list; AlbumCard previews the first 4.
 */

export const albums = [
  {
    id: 'goodbye-good-riddance',
    title: 'Goodbye & Good Riddance',
    year: 2018,
    cover: '/images/goodbye-good-riddance.jpg',
    accentColor: '#e05c5c',
    label: 'Grade A / Interscope',
    featuredTrack: 'Lucid Dreams',
    itunesSearchTerm: 'juice wrld lucid dreams',
    description:
      'The debut album that introduced Juice WRLD\'s signature blend of emo vulnerability and melodic trap. Fuelled by the breakout smash "Lucid Dreams", it peaked at #4 on the Billboard 200.',
    tracks: [
      'Lucid Dreams',
      'All Girls Are the Same',
      'Lean Wit Me',
      'Wasted',
      'Candles',
      'Scared of Love',
      'Hide',
      'Hurt Me',
      'Used to',
      'Fine China',
      'Empty',
      'Righteous',
    ],
  },
  {
    id: 'death-race-for-love',
    title: 'Death Race for Love',
    year: 2019,
    cover: '/images/death-race-for-love.jpg',
    accentColor: '#d4a017',
    label: 'Grade A / Interscope',
    featuredTrack: 'Robbery',
    itunesSearchTerm: 'juice wrld robbery',
    description:
      'Juice WRLD\'s second studio album debuted at #1 on the Billboard 200, making him one of the youngest artists to achieve back-to-back #1 debuts.',
    tracks: [
      'Empty',
      'Robbery',
      'Maze',
      'HeMotions',
      'Fast',
      'Hear Me Calling',
      'Syphilis',
      'No Wavering',
      'The Bees Knees',
      'Rider',
      'Close Eyes',
      'Conversations',
      'Fallen',
      'Flaws and Sins',
      'Ring Ring',
      'Armed and Dangerous',
      'Righteous',
      'Intro',
    ],
  },
  {
    id: 'legends-never-die',
    title: 'Legends Never Die',
    year: 2020,
    cover: '/images/legends-never-die.jpg',
    accentColor: '#5b8fff',
    label: 'Grade A / Interscope',
    featuredTrack: 'Wishing Well',
    itunesSearchTerm: 'juice wrld wishing well',
    description:
      'The first posthumous album, released on what would have been his 22nd birthday. Debuted at #1 and became the best-selling album in its debut week of 2020.',
    tracks: [
      'Righteous',
      'Hate the Other Side',
      'Life\'s a Mess',
      'Wishing Well',
      'Conversations',
      'Come & Go',
      'Smile',
      'Titanic',
      'Fighting Fires',
      'Dying Inside',
      'Bad Energy',
      'Man of the Year',
      'Stay High',
      'Screw Juice',
      'Blood on My Jeans',
    ],
  },
  {
    id: 'fighting-demons',
    title: 'Fighting Demons',
    year: 2021,
    cover: '/images/fighting-demons.jpg',
    accentColor: '#a259ff',
    label: 'Grade A / Interscope',
    featuredTrack: 'Already Dead',
    itunesSearchTerm: 'juice wrld already dead',
    description:
      'The second posthumous album debuted at #1 on the Billboard 200, showcasing Juice\'s most raw and introspective songwriting — a window into the battles he fought privately.',
    tracks: [
      'doom',
      'Already Dead',
      'Burn',
      'Rockstar in His Prime',
      'Girl of My Dreams',
      'Cigarettes',
      'Wandered to LA',
      'iPhone',
      'Go Hard',
      'Until the Plug Comes Back Around',
      'I Want It',
      'Bad Boy',
      'Feline',
      'Relocate',
      'Feel Alone',
    ],
  },
];

/**
 * Helper — look up a single album by its slug id.
 * Used by Timeline page to cross-reference highlightAlbum slugs.
 */
export function getAlbumById(id) {
  return albums.find((album) => album.id === id) || null;
}