/**
 * Photos and videos of the gaushala. Add one entry per picture or video, then run `npm run build`.
 *
 * A photo: put the file in `static/media/` and write
 *   { type: "photo", src: "/media/gate.jpg", width: 1600, height: 1200, caption: { hi: "…", en: "…" }, confirmed: true }
 *
 * A video on YouTube (best for long videos): write the id from the video's address, and a still picture
 *   { type: "video", youtube: "VIDEO_ID", poster: "/media/aarti.jpg", caption: { hi: "…", en: "…" }, confirmed: true }
 *
 * A short video file kept on the site itself (under 100 MB):
 *   { type: "video", src: "/media/aarti.mp4", poster: "/media/aarti.jpg", caption: { hi: "…", en: "…" }, confirmed: true }
 *
 * Keep photos under about 400 KB each (1600 px wide is plenty). Use only pictures the gaushala took
 * or has permission to show. An entry with `confirmed: false` is shown only in the preview build.
 * The first four photos are also shown on the home page.
 *
 * The entries below are samples to show the layout. Replace them with real photos and videos.
 */
const samplePhoto = { type: "photo", src: "", caption: { hi: "नमूना: चित्र का परिचय यहां आएगा", en: "Sample: the photo's caption goes here" }, confirmed: false };
const sampleVideo = { type: "video", src: "", caption: { hi: "नमूना: वीडियो का परिचय यहां आएगा", en: "Sample: the video's caption goes here" }, confirmed: false };

export const MEDIA = [samplePhoto, samplePhoto, samplePhoto, samplePhoto, samplePhoto, samplePhoto, sampleVideo, sampleVideo, sampleVideo];
