// The song list's player: one <audio> for the whole page, which loads nothing until a song starts.
const audio = document.getElementById('song')
const bar = document.getElementById('player')
const part = (name) => bar.querySelector(`[data-player="${name}"]`)
const [title, group, toggle, previous, next, seek, elapsed, total, message] = [
  'title', 'group', 'toggle', 'previous', 'next', 'seek', 'elapsed', 'total', 'message',
].map(part)
const songs = [...document.querySelectorAll('.song')].map((row) => ({
  row,
  button: row.querySelector('.play'),
  error: row.querySelector('.song-error'),
  name: row.querySelector('.song-name').textContent,
  group: row.closest('.group').dataset.group,
  file: row.dataset.file,
  seconds: Number(row.dataset.seconds),
}))

let current = null
/** The slider is being moved: playback mustn't pull it back. */
let seeking = false

const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
const spoken = (s) => {
  const count = (n, unit) => `${n} ${unit}${n === 1 ? '' : 's'}`
  return `${count(Math.floor(s / 60), 'minute')} ${count(Math.floor(s % 60), 'second')}`
}
const neighbor = (step) => songs[songs.indexOf(current) + step]

/** Some browsers don't call a song that failed to load paused. */
const stopped = () => audio.paused || audio.error !== null

function showTime(seconds) {
  const at = Math.min(seconds, current.seconds)
  elapsed.textContent = clock(at)
  seek.value = at
  seek.setAttribute('aria-valuetext', `${spoken(at)} of ${spoken(current.seconds)}`)
}

function showState() {
  const playing = current !== null && !stopped()
  for (const song of songs) {
    const mine = song === current
    song.row.classList.toggle('current', mine)
    song.button.classList.toggle('playing', mine && playing)
    song.button.setAttribute('aria-label', `${mine && playing ? 'Pause' : 'Play'} ${song.name}`)
  }
  toggle.classList.toggle('playing', playing)
  toggle.setAttribute('aria-label', playing ? 'Pause' : 'Play')
  if ('mediaSession' in navigator) navigator.mediaSession.playbackState = playing ? 'playing' : 'paused'
}

function fail(song) {
  song.error.textContent = "This song couldn't be loaded. Try again, or pick another."
  song.row.closest('details').open = true
  if (song !== current) return
  message.textContent = "Couldn't load this song"
  showState()
}

function resume() {
  const song = current
  // After a failure the file has to be asked for again.
  if (audio.error !== null) audio.load()
  song.error.textContent = ''
  message.textContent = ''
  audio.play().catch((error) => {
    // Another song was started, or it was paused, before this one was ready.
    if (error.name !== 'AbortError' && song === current) fail(song)
  })
}

function start(song) {
  current = song
  seeking = false
  audio.src = song.file
  bar.hidden = false
  document.body.classList.add('has-player')
  song.row.closest('details').open = true
  title.textContent = song.name
  group.textContent = song.group
  total.textContent = clock(song.seconds)
  seek.max = song.seconds
  previous.disabled = neighbor(-1) === undefined
  next.disabled = neighbor(1) === undefined
  showTime(0)
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: song.name,
      artist: 'Algorhythmidi',
      album: `Learned from ${song.group}`,
      artwork: [{ src: 'images/icon-180.png', sizes: '180x180', type: 'image/png' }],
    })
  }
  resume()
}

const playPause = () => (stopped() ? resume() : audio.pause())
const step = (by) => {
  const song = neighbor(by)
  if (song !== undefined) start(song)
}
const jump = (seconds) => {
  audio.currentTime = seconds
  showTime(seconds)
}

/** The page shares its storage with the apps beside it, hence the name. */
const VOLUME_KEY = 'algorithmidi-home.volume'
const [loudness, mute, volume] = ['loudness', 'mute', 'volume'].map(part)

function setVolume(percent, muted) {
  volume.value = percent
  volume.setAttribute('aria-valuetext', muted ? 'Muted' : `${percent}%`)
  // Squared, so that halfway sounds like about half as loud.
  audio.volume = (percent / 100) ** 2
  audio.muted = muted
  mute.classList.toggle('muted', muted)
  mute.setAttribute('aria-label', muted ? 'Unmute' : 'Mute')
}

// iPhones leave the volume to their own buttons: setting it does nothing, so no slider there.
audio.volume = 0.5
if (audio.volume === 0.5) {
  let saved = null
  try {
    saved = localStorage.getItem(VOLUME_KEY)
  } catch {
    // Storage is blocked: full volume every time.
  }
  const percent = Number(saved)
  setVolume(saved !== null && percent > 0 && percent <= 100 ? percent : 100, false)
  loudness.hidden = false
  /** What unmuting goes back to when the slider was pulled down to nothing. */
  let audible = Number(volume.value)
  volume.addEventListener('input', () => {
    const now = Number(volume.value)
    setVolume(now, now === 0)
    if (now === 0) return
    audible = now
    try {
      localStorage.setItem(VOLUME_KEY, String(now))
    } catch {
      // Not remembered, that's all.
    }
  })
  mute.addEventListener('click', () => setVolume(audible, !audio.muted))
}

for (const song of songs) {
  song.button.addEventListener('click', () => (song === current ? playPause() : start(song)))
}
toggle.addEventListener('click', playPause)
previous.addEventListener('click', () => step(-1))
next.addEventListener('click', () => step(1))
seek.addEventListener('input', () => {
  seeking = true
  showTime(Number(seek.value))
})
seek.addEventListener('change', () => {
  seeking = false
  jump(Number(seek.value))
})

audio.addEventListener('play', showState)
audio.addEventListener('pause', showState)
audio.addEventListener('timeupdate', () => {
  if (!seeking) showTime(audio.currentTime)
})
audio.addEventListener('waiting', () => (message.textContent = 'Loading…'))
audio.addEventListener('playing', () => (message.textContent = ''))
audio.addEventListener('error', () => fail(current))
audio.addEventListener('ended', () => {
  const following = neighbor(1)
  // On to the next song of the same composer; the last one is the end.
  if (following?.group === current.group) start(following)
  else showState()
})

if ('mediaSession' in navigator) {
  const actions = {
    play: resume,
    pause: () => audio.pause(),
    previoustrack: () => step(-1),
    nexttrack: () => step(1),
    seekto: (details) => jump(details.seekTime),
  }
  for (const [action, handler] of Object.entries(actions)) {
    try {
      navigator.mediaSession.setActionHandler(action, handler)
    } catch {
      // This browser doesn't know the action.
    }
  }
}
