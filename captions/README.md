# Hold On · 双语字幕

[demo.tsv](demo.tsv) 提供两句为开源示例新写的旁白。[timing.tsv](timing.tsv) 保留原片的 47 句时间和 225 个演唱组，留空两栏文字。可用自己的译文和有授权的原文填入。生成器只读取本地文件。

From the project root run `python captions/build.py demo`. This writes `review/demo.ass` and `review/demo.srt`. With FFmpeg and libass installed, try the sample on a short render.

```sh
npm run sample
ffmpeg -i review/reel-0-90.mp4 -vf ass=review/demo.ass -an review/preview.mp4
```

## Timing sheet

Copy `timing.tsv` to `lyrics.tsv` inside this folder. Each non-comment row has five tab-separated fields. Use seconds with up to two decimal places.

| Field | Meaning |
| --- | --- |
| End | Cue end time |
| Accent | Start of the gold highlight |
| Chinese | Surround exactly one highlighted phrase with asterisks |
| English | Use an underscore for a space and a slash to split sung groups |
| Onsets | One start time per sung group, in ascending order and separated by spaces |

The rows must not overlap. Text cannot include braces or backslashes. Both lines appear 60 ms before their first downbeat. In [build.py](build.py), `framing` overrides the position for specific row numbers to keep hands, faces and props visible.

- `npm run captions` creates **Hold-On-Bilingual.ass** and **Hold-On-Bilingual.srt**.
- `npm run bilingual` burns the styled track into **Hold-On-1080p.mp4** after the main render and writes **Hold-On-Bilingual-1080p.mp4**. It preserves AAC packets and refuses to overwrite an existing video.
- `python captions/check.py` checks a full 47-cue export using the original timing grid. It samples two text rows per cue and nine uncaptioned moments, compares audio packet hashes and decodes the entire movie. Adapt those samples if you change the timing grid.

The ASS style uses Microsoft YaHei Bold, Franklin Gothic Heavy and Cambria Bold. SRT carries plain text only. The local lyric sheet and generated tracks are ignored by Git.
