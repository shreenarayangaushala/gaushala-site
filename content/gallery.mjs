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
 *   { type: "video", src: "/media/aarti.mp4", poster: "/media/aarti.jpg", width: 480, height: 850, caption: { hi: "…", en: "…" }, confirmed: true }
 *
 * Keep photos under about 400 KB each (1600 px wide is plenty). Use only pictures the gaushala took
 * or has permission to show. An entry with `confirmed: false` is shown only in the preview build.
 * Always give the width and height: the page uses them to show tall and wide pictures side by side, uncut.
 * On phones a tall photo is cut a little; `focus` ("50% 80%") says which part to keep.
 * The first four photos are also shown on the home page, or five beside a video that has `home: true`.
 * Before adding a video, listen to it: no private talk, and no music the gaushala may not use.
 */
export const MEDIA = [
  { type: "photo", src: "/media/aerial.jpg", width: 1080, height: 810, caption: { hi: "ऊपर से गौशाला। चित्र: तेजल फोटोग्राफी", en: "The gaushala from above. Picture: Tejal Photography" }, confirmed: true },
  { type: "photo", src: "/media/cow-and-calf.jpg", width: 900, height: 1600, focus: "50% 78%", caption: { hi: "गाय और दूध पीता बछड़ा", en: "A cow and her calf" }, confirmed: true },
  { type: "photo", src: "/media/grey-cow.jpg", width: 1200, height: 1600, focus: "50% 80%", caption: { hi: "शेड के पास गोवंश", en: "By the shed" }, confirmed: true },
  { type: "photo", src: "/media/brown-calf.jpg", width: 900, height: 1600, focus: "50% 85%", caption: { hi: "माला पहने", en: "Wearing a bead garland" }, confirmed: true },
  { type: "photo", src: "/media/under-the-trees.jpg", width: 900, height: 1600, focus: "50% 80%", caption: { hi: "पेड़ों की छांव में", en: "In the shade of the trees" }, confirmed: true },
  { type: "photo", src: "/media/gathering-aarti.jpg", width: 1600, height: 900, caption: { hi: "गोवंश की आरती में जुटे लोग", en: "People gathered for the aarti of the cows" }, confirmed: true },
  { type: "photo", src: "/media/aarti-evening.jpg", width: 1600, height: 1200, caption: { hi: "शाम की आरती", en: "Aarti in the evening" }, confirmed: true },
  { type: "photo", src: "/media/honour.jpg", width: 900, height: 1600, focus: "50% 75%", caption: { hi: "गौशाला की ओर से सम्मान", en: "An honour from the gaushala" }, confirmed: true },
  { type: "photo", src: "/media/care-in-shed.jpg", width: 1200, height: 1600, focus: "50% 80%", caption: { hi: "शेड में गोवंश की देखभाल", en: "Looking after an animal in the shed" }, confirmed: true },
  { type: "video", src: "/media/aerial-film.mp4", poster: "/media/aerial-film.jpg", width: 720, height: 1280, home: true, caption: { hi: "ऊपर से गौशाला की फिल्म। फिल्म: तेजल फोटोग्राफी", en: "The gaushala from the air. Film: Tejal Photography" }, confirmed: true },
  { type: "video", src: "/media/tour.mp4", poster: "/media/tour.jpg", width: 478, height: 850, caption: { hi: "गौशाला की एक झलक", en: "A look around the gaushala" }, confirmed: true },
  { type: "video", src: "/media/aarti-video.mp4", poster: "/media/aarti-video.jpg", width: 848, height: 478, caption: { hi: "गोवंश की आरती", en: "Aarti of the cows" }, confirmed: true },
  { type: "video", src: "/media/calves.mp4", poster: "/media/calves.jpg", width: 464, height: 832, caption: { hi: "शेड में बछड़े", en: "Calves in the shed" }, confirmed: true },
  { type: "video", src: "/media/fodder-evening.mp4", poster: "/media/fodder-evening.jpg", width: 464, height: 832, caption: { hi: "चारा खाता गोवंश", en: "Cattle at the fodder trough" }, confirmed: true },
  { type: "video", src: "/media/fodder-morning.mp4", poster: "/media/fodder-morning.jpg", width: 464, height: 832, caption: { hi: "लंबी नांद में चारा", en: "Fodder in the long trough" }, confirmed: true },
  { type: "video", src: "/media/calves-playing.mp4", poster: "/media/calves-playing.jpg", width: 464, height: 832, caption: { hi: "खेलते बछड़े", en: "Calves playing" }, confirmed: true },
  { type: "video", src: "/media/herd-under-trees.mp4", poster: "/media/herd-under-trees.jpg", width: 464, height: 832, caption: { hi: "पेड़ों के नीचे गोवंश", en: "The herd under the trees" }, confirmed: true },
  { type: "video", src: "/media/herd-in-open.mp4", poster: "/media/herd-in-open.jpg", width: 464, height: 832, caption: { hi: "खुले बाड़े में गोवंश", en: "The herd in the open yard" }, confirmed: true },
  { type: "video", src: "/media/resting-in-shed.mp4", poster: "/media/resting-in-shed.jpg", width: 464, height: 832, caption: { hi: "शेड में आराम", en: "Resting in the shed" }, confirmed: true },
  { type: "video", src: "/media/big-shed.mp4", poster: "/media/big-shed.jpg", width: 464, height: 832, caption: { hi: "शेड के अंदर", en: "Inside the shed" }, confirmed: true },
  { type: "video", src: "/media/feed-making.mp4", poster: "/media/feed-making.jpg", width: 478, height: 850, caption: { hi: "गोवंश के लिए तैयार दाना", en: "Feed made ready for the cattle" }, confirmed: true },
];
