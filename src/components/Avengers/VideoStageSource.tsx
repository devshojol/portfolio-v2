import { type Ref } from "react";

/* Primed so the first frame is decoded and ready to be drawn. */
const prime = (video: HTMLVideoElement) => {
  video
    .play()
    .then(() => {
      video.pause();
      video.currentTime = 0;
    })
    .catch(() => {});
};

/** Off-screen `<video>` the stage canvas reads its frames from. */
const VideoStageSource = ({ src, ref }: { src: string; ref?: Ref<HTMLVideoElement> }) => {
  /* Parked off-screen: they are frame sources, not what the visitor looks at. */
  const sourceStyle = {
    position: "absolute" as const,
    left: 0,
    top: 0,
    width: 2,
    height: 2,
    opacity: 0.01,
    pointerEvents: "none" as const,
  };

  return (
    <video
      ref={ref}
      src={src}
      muted
      playsInline
      preload="auto"
      disablePictureInPicture
      aria-hidden
      style={sourceStyle}
      onLoadedMetadata={(e) => prime(e.currentTarget)}
    />
  );
};

export default VideoStageSource;
