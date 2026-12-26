# Overscored

Type anything. It gets a movie score.

**[Try it](https://overscored.vercel.app/)**

- The music follows the mood of the sentence. "hey can we talk" goes ominous, "I got the job" brings in the brass.
- Every letter is a note, and your words become sheet music.
- Hold backspace and it plays in reverse. Stop mid-sentence and it hangs on an unresolved chord.
- About 1150 words and phrases set something off: sound effects, bleeps for swearing, and 48 songs. They live in plain lists in `triggers.js`, so adding one is a one-line pull request.
- Add your own sounds: name a file after the word that should play it. They stay in your browser.
- Piano mode turns your keyboard into fixed keys, laid out like GarageBand's musical typing, with eight public domain songs that light up the next key.
- Pick a key and a scale, or let the scale follow the mood.
- From December 1 to January 2 the page dresses up, and every letter plays a carol whatever the mood.
- "merry christmas" and "happy new year" let your typing play the tune.

## How it works

Each letter moves a melody up or down a few steps inside a five-note scale, so there are no wrong notes. Chords and drums play underneath in time. A small word-weight model in `mood.js` and `weights.js` guesses the mood in the browser. It was trained on about 1,400 example messages written by an AI model and got 69% right on 160 messages it had not seen (random guessing would get 12%).

All music is synthesised live with the Web Audio API. There is no build step: serve the folder and open it.

## Privacy

What you type stays in the page. Visits are counted with Vercel Web Analytics, which uses no cookies. Song words load YouTube's player, and fonts come from Google Fonts.

## Credits

Recorded sound effects are CC0 and listed in [SOUNDS.md](SOUNDS.md). "Jingle Bells" and "Auld Lang Syne" are public domain. Songs play through YouTube's own player.

Prior work worth seeing: [Dear Diary](https://magenta.tensorflow.org/dear-diary) and [Typatone](https://typatone.com).
