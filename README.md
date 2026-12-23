<p align="center"><a href="https://mwmckenzie.github.io/algorhythmidi-online/"><img src="images/icon.svg" width="88" alt=""></a></p>

<h1 align="center">Algorhythmidi</h1>

<p align="center"><strong>Give it one song. It writes you new ones.</strong></p>

<p align="center">
  <a href="https://mwmckenzie.github.io/algorhythmidi-online/"><strong>▶ Open the app</strong></a> ·
  <a href="https://mwmckenzie.github.io/algorithmidi/">Website</a> ·
  <a href="https://www.youtube.com/channel/UCVU-bWvPbXxodLzLDLv7sdA">YouTube</a> ·
  <a href="https://open.spotify.com/artist/7C6jOp5MsmuRrsFhsckSq2">Spotify</a> ·
  <a href="https://github.com/mwmckenzie/algorhythmidi-online">Source code</a>
</p>

[![Algorhythmidi playing a new song made from Chopin's Fantaisie-Impromptu, with the Generate panel beside it](images/studio.jpg)](https://mwmckenzie.github.io/algorhythmidi-online/)

## Out now, in your browser

Algorhythmidi learns how a song moves from note to note, writes a new one from it, and plays it for you on a 3D note highway. It's free, with nothing to install and no account:

### **[mwmckenzie.github.io/algorhythmidi-online](https://mwmckenzie.github.io/algorhythmidi-online/)**

1. **Pick a song.** 45 come with it, or drop in a MIDI file of your own.
2. **Press Generate.** A new song is written and starts to play.
3. **Make it yours.** Change the style, open up the settings, and keep the ones you like.

## What it does

- **45 songs included.** Bach to Joplin, ready to learn from. Or drop in MIDI files of your own.
- **Every setting is yours.** 45 generator settings, from memory and surprise to meter, dynamics and pedal, with limits that keep them sensible.
- **Same seed, same song.** Each song has a seed. Use it again with the same settings and you get the same music, note for note.
- **Compare with the original.** Switch between the original and the generated song on the same highway.
- **Keep what you like.** Save songs to your library with the settings that made them, or export them as MIDI.
- **Private, and works offline.** It runs entirely in your browser. Nothing is uploaded, and it works offline once loaded.
- **Phones and tablets too.** The layout adapts to the screen.

### Four styles to start from

| Style | What you get |
|---|---|
| **Classic** | The original recipe. |
| **Faithful** | Long stretches of the source, joined smoothly. |
| **Remix** | Familiar bits in a new order. |
| **Wild** | Short memory, few rules. |

### See how each song came out

<img src="images/card.png" width="360" align="right" alt="The report on a new song: match to original 49%, blended; freedom 43%, some room">

Every new song comes with two readings:

- **Match to original:** how much of it is passages taken straight from the source.
- **Freedom:** how open each next step was. 100% is a coin flip or better every time.

When a setting would help, there's a tip for getting something fresher, or closer to the original.

<br clear="right">

### Fifteen looks

| | |
|---|---|
| ![Synthwave look, playing a song made from Für Elise](images/look-synthwave.jpg)<br>**Synthwave** · from *Für Elise* | ![Neon look, playing a song made from Maple Leaf Rag](images/look-neon.jpg)<br>**Neon** · from *Maple Leaf Rag* |
| ![Inferno look, playing a song made from Rondo alla Turca](images/look-inferno.jpg)<br>**Inferno** · from *Rondo alla Turca* | ![Crystal look, playing a song made from Prelude in C](images/look-crystal.jpg)<br>**Crystal** · from *Prelude in C* |
| ![Blueprint look, playing a song made from Invention No. 8](images/look-blueprint.jpg)<br>**Blueprint** · from *Invention No. 8* | ![Aurora look, playing a song made from Clair de lune](images/look-aurora.jpg)<br>**Aurora** · from *Clair de lune* |

### A library, and a pocket version

![The library: songs with search, tags, composers and hands](images/library.jpg)

<p align="center">
  <img src="images/phone-panel.jpg" width="260" alt="The Generate panel on a phone">
  <img src="images/phone-play.jpg" width="260" alt="A generated song playing on a phone">
</p>

## The Micro Music Model

Large models train on huge collections of music. The **Micro Music Model (MMM)** trains on **one song**, on the spot, in your browser.

Under the hood it's a Markov chain with an adjustable memory:

1. **The bars** come first. If the song changes meter, the new one learns to as well.
2. **The lead part** follows. At each step it looks back at the last few notes or chords, finds what came next in the original, and picks one. At a dead end it backs up and tries another way.
3. **The other hand** gets an accompaniment that was played under that step in the original.
4. **The finish** smooths loudness and tempo over the joins, and adds pedal.

The more a song repeats and varies its own ideas, the more there is to recombine.

## Listen

**[▶ Press play on the website](https://mwmckenzie.github.io/algorithmidi/#listen):** 49 songs, almost 6 hours of music, with no account needed. They're learned from Bach, Beethoven, Mozart, Pachelbel, Vivaldi, Joplin, Liszt, Chopin, Brahms and Rachmaninov, and were made with the original desktop version of the generator.

Algorhythmidi is also on **[YouTube](https://www.youtube.com/channel/UCVU-bWvPbXxodLzLDLv7sdA)** and **[Spotify](https://open.spotify.com/artist/7C6jOp5MsmuRrsFhsckSq2)**.

[![Fugue Generation in G Minor, on YouTube](https://i.ytimg.com/vi/kPm2oxv6crY/hqdefault.jpg)](https://www.youtube.com/watch?v=kPm2oxv6crY)

## About this repository

This is Algorhythmidi's home page. The app and its source code are in [algorhythmidi-online](https://github.com/mwmckenzie/algorhythmidi-online).

© 2026 Matthew McKenzie. The website's typeface, Inter Tight, is under the [SIL Open Font License](fonts/OFL.txt).
