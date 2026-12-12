# Credits

**Hold On · 别松手** was developed by [MrH0v0](https://github.com/MrH0v0) with ChatGPT. The original Canvas scene code, character rigs, generated artwork, render tools and documentation are released under [MIT](LICENSE).

## Song and context

- The animation was timed to *I’m Upping My P(doom)*. Credits include osmarks, MusicPerson and contributors from the EleutherAI Discord. See [osmarks’ account of the song and its contributors](https://docs.osmarks.net/hypha/p%28doom%29_song_objectively_correct_interpretation) for the writing and production history.
- [JohnHeibel/PDoomVideo](https://github.com/JohnHeibel/PDoomVideo) and [the reference video](https://youtu.be/8j-hR4fJywU) inspired the project. The reference repository provided the local playback version and an initial cue reference. The timing in this cut uses the local recording and original animation staging.
- Reference audio SHA-256 is `7cdd9e61061f5f118370e58a9c46666a3ee92b8442e8b7fae497d992991c6647`. The [release assets](https://github.com/MrH0v0/pdoom-hold-on/releases/tag/v1.0.0) use the [Claude-Pop version by deckard](https://x.com/slimer48484/status/2097752569212756134) from [JohnHeibel/PDoomVideo](https://github.com/JohnHeibel/PDoomVideo/blob/main/assets/pdoom.mp3). The song, recording, lyrics and translation remain outside the project’s MIT license.
- The probability readings and events in this film are fictional. The Chinese notes in `notes.json` explain visual references.

## Other materials

- The robot wears the OpenAI mark from [Simple Icons 13.21.0](https://github.com/simple-icons/simple-icons/blob/13.21.0/icons/openai.svg), whose collection carries a [CC0 dedication](https://github.com/simple-icons/simple-icons/blob/13.21.0/LICENSE.md). See the path in `knot()` in `src/cast.js`. OpenAI and ChatGPT are marks of OpenAI. This is an independent fan production. No endorsement is implied.
- Names and marks belong to their respective owners. This project grants no trademark rights. Font files are not redistributed.
- The renderer uses [@napi-rs/canvas](https://github.com/Brooooooklyn/canvas) and [FFmpeg](https://ffmpeg.org/). The analysis tools use [NumPy](https://numpy.org/) and [SciPy](https://scipy.org/). Dependencies remain under their respective licenses.
- The offline player uses native browser APIs. A host may optionally provide its own GSAP timeline library. This distribution does not include GSAP.
