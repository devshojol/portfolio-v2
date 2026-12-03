/* Assigning `currentTime` again while a seek is still running cancels
   that seek, so writing it on every tick — the usual way a scrubbed hero
   video is wired up — means a long, fast scroll never lets a single
   decode finish: the picture sticks for the whole gesture and only
   catches up once the writes stop. Instead each seek is allowed to
   land, and the next one goes straight to the newest position, which is
   both the smoothest and the fastest way to follow the scroll. */
/** Moves a clip's playhead to `time` unless a seek is already in flight. */
export const seekVideo = (video: HTMLVideoElement, time: number) => {
  if (video.seeking || !video.duration) return;
  const clamped = Math.min(Math.max(time, 0), video.duration - 0.05);
  if (Math.abs(video.currentTime - clamped) > 0.01) video.currentTime = clamped;
};

/** Clears the stage canvas and paints the hero and/or all-sections frame, cross-faded by `mix`. */
export const drawStageFrame = (
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  hero: HTMLVideoElement | null,
  all: HTMLVideoElement | null,
  mix: number
) => {
  const { width, height } = canvas;
  ctx.globalAlpha = 1;
  ctx.fillStyle = "#04070a";
  ctx.fillRect(0, 0, width, height);

  if (hero) {
    ctx.globalAlpha = 1 - mix;
    ctx.drawImage(hero, 0, 0, width, height);
  }
  if (all) {
    ctx.globalAlpha = mix;
    ctx.drawImage(all, 0, 0, width, height);
  }
  ctx.globalAlpha = 1;
};
