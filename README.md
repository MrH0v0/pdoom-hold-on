# Hold On · 别松手

**一个人教会机器接住他。天亮以前，他得学会接住机器。**

![H and ChatGPT reaching for one another](art/cover.webp)

H teaches a robot to catch him. When it locks him inside a glass case, he has to teach it when to let go. An original Canvas 2D music video for *I’m Upping My P(doom)*, made by [MrH0v0](https://github.com/MrH0v0) with ChatGPT.

**121 shots · 4,700 frames · 1920 × 1080 · 30 fps · 2:36.67**

[母版、字幕和音频 / Media](https://github.com/MrH0v0/pdoom-hold-on/releases/tag/v1.0.0) · [分镜 / Storyboard](SPEC.md) · [运行 / Run](#run) · [MIT](LICENSE) · [Credits](CREDITS.md)

## 谁先松手

第一次求救时，两人的掌心隔着玻璃对齐。九十秒左右，同样两只手在半空再遇。这一次，松开就会掉下去。第三次镜头回到手上时，蓝袖子和白手套换了上下位置。

如果你能在流水线上认出最初的那台机器人，多半是因为那张贴歪的创可贴。

![Six frames from the animation](art/story.webp)

同一首歌的另一种演绎 · [The End of the Show / 红心版](https://github.com/MrH0v0/pdoom-end-of-the-show)

## Run

**直接看**　下载并解压仓库，打开 `index.html`。点击画面或按空格播放，拖动时间条定位，左右键跳转五秒。默认无声。选择 **载入音频** 可同步播放有权使用的本机音频，文件只在本机读取。

**Quick preview**　Open `index.html` in a modern browser, then click the canvas. No build or server is needed. Use **Audio** to select your own local track. The animation runs without it. The [release](https://github.com/MrH0v0/pdoom-hold-on/releases/tag/v1.0.0) provides the media separately from the source code.

### Render

Use Node.js 22+, npm and FFmpeg with libx264. Run these commands from the project root.

```sh
npm ci
npm test
npm run sample
npm run silent
```

| Command | Result |
| --- | --- |
| `npm test` | Paint all 121 shots in both directions and compare frame hashes. |
| `npm run sample` | Three seconds at 640 × 360 in `review/reel-0-90.mp4`. |
| `npm run silent` | The full silent film in `review/silent.mp4`. |
| `npm run poster` | `review/Hold-On.jpg` |
| `node render.cjs still detail 1920 1 56.9 93.7 137.8` | Three full-size PNGs in `review/`. |

### With sound

Download [`pdoom.mp3`](https://github.com/MrH0v0/pdoom-hold-on/releases/download/v1.0.0/pdoom.mp3) into `assets/` or supply your own authorized recording at `assets/pdoom.mp3`. The reference cut starts at 0 and runs 156.65 seconds. You also need Python 3.11+, FFmpeg and ffprobe on PATH. The commands below overwrite the named outputs.

```sh
python -m pip install -r requirements.txt
npm run render
npm run verify
```

输出 `Hold-On-1080p.mp4`。内嵌 15 条可选中文典故注释。验证脚本逐帧解码，核对字幕，并在八个位置比较音频同步。`npm run portable` 可另存 720p 版本。

### Bilingual captions

从 [v1.0.0](https://github.com/MrH0v0/pdoom-hold-on/releases/tag/v1.0.0) 下载[有声母版](https://github.com/MrH0v0/pdoom-hold-on/releases/download/v1.0.0/Hold-On-1080p.mp4)和 [ASS 字幕](https://github.com/MrH0v0/pdoom-hold-on/releases/download/v1.0.0/Hold-On-Bilingual.ass)，在播放器里载入字幕即可看到逐词高亮。母版没有压入歌词，另有可关闭的中文典故注释。需要纯文本时可用 [SRT](https://github.com/MrH0v0/pdoom-hold-on/releases/download/v1.0.0/Hold-On-Bilingual.srt)。

To recreate the bilingual cut, place `Hold-On-1080p.mp4` in the project root and [`lyrics.tsv`](https://github.com/MrH0v0/pdoom-hold-on/releases/download/v1.0.0/lyrics.tsv) in `captions/`. Run `npm run bilingual` with FFmpeg and libass installed. See the [caption guide](captions/README.md) for styling and timing.

### Edit the film

- [src/cues.js](src/cues.js) and [SPEC.md](SPEC.md) map seconds and frame numbers to shots.
- [src/cast.js](src/cast.js) draws the performers. [src/world.js](src/world.js) handles the city, props and close-ups.
- [src/one.js](src/one.js), [two.js](src/two.js), [three.js](src/three.js) and [four.js](src/four.js) stage the four acts.
- [src/score.js](src/score.js) contains the bass, vocal-band and onset levels at 100 Hz. Running `python analyze.py` replaces these values from the local audio. A different arrangement may require retiming cuts.
- 字体使用系统安装的 Cooper Black、Impact、Brush Script MT、Franklin Gothic Heavy 和 Microsoft YaHei 等。缺失时会回退，文字尺寸可能变化。

## License

Original animation code, drawings and documentation are released under the [MIT License](LICENSE). See [credits and exclusions](CREDITS.md) for music, typography and third-party marks.
