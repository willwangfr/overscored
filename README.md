# Overscored

Type anything. It gets a movie score.

**[Try it](https://willwangfr.github.io/overscored/)**

- The music follows the mood of the sentence. "hey can we talk" goes ominous, "I got the job" brings in the brass.
- Every letter is a note, and your words become sheet music.
- Hold backspace and it plays in reverse. Stop mid-sentence and it hangs on an unresolved chord.
- Some words set off sound effects (bruh, boom, wait what), and some play a song.
- "merry christmas" and "happy new year" let your typing play the tune.

## How it works

Each letter moves a melody up or down a few steps inside a five-note scale, so there are no wrong notes. Chords and drums play underneath in time. A small word-weight model in `mood.js` and `weights.js` guesses the mood in the browser. It was trained on about 1,400 example messages written by an AI model and got 69% right on 160 messages it had not seen (random guessing would get 12%).

All music is synthesised live with the Web Audio API. There is no build step: serve the folder and open it.

## Privacy

What you type stays in the page. Song words load YouTube's player, and fonts come from Google Fonts.

## Credits

Recorded sound effects are CC0 and listed in [SOUNDS.md](SOUNDS.md). "Jingle Bells" and "Auld Lang Syne" are public domain. Songs play through YouTube's own player.

Prior work worth seeing: [Dear Diary](https://magenta.tensorflow.org/dear-diary) and [Typatone](https://typatone.com).
