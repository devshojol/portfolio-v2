/** Code-panel snippets for the single-tween demos and the timeline demo. */
export const basicSnippets: Record<string, string> = {
  "GSAP To": `useGSAP(() => {
  gsap.to('#blue-box', {
    x: 250,
    rotation: 360,
    borderRadius: '100%',
    duration: 2,
    ease: 'power1.inOut',
    repeat: -1,
    yoyo: true,
  });
});`,

  "GSAP From": `useGSAP(() => {
  gsap.from('#green-box', {
    x: 250,
    rotation: 360,
    borderRadius: '100%',
    duration: 2,
    ease: 'power1.inOut',
    repeat: -1,
    yoyo: true,
  });
});`,

  "GSAP FromTo": `useGSAP(() => {
  gsap.fromTo(
    '#red-box',
    {
      x: 0,
      rotation: 0,
      borderRadius: '0%',
    },
    {
      x: 250,
      rotation: 360,
      borderRadius: '100%',
      duration: 2,
      ease: 'bounce.out',
      repeat: -1,
      yoyo: true,
    }
  );
});`,

  "GSAP Timeline": `// Built inside useGSAP and held in a ref. Creating it in the
// component body would hand back a new, empty timeline on every
// render while the tweens stayed on the first one.
const timelineRef = useRef<gsap.core.Timeline | null>(null);

useGSAP(() => {
  const timeline = gsap.timeline({ repeat: -1, repeatDelay: 1, yoyo: true });
  timelineRef.current = timeline;

  timeline.to('#yellow-box', {
    x: 250,
    rotation: 360,
    borderRadius: '100%',
    duration: 2,
    ease: 'back.inOut',
  });

  timeline.to('#yellow-box', {
    y: 250,
    scale: 2,
    rotation: 360,
    borderRadius: '100%',
    duration: 2,
    ease: 'back.inOut',
  });

  timeline.to('#yellow-box', {
    x: 500,
    scale: 1,
    rotation: 360,
    borderRadius: '8px',
    duration: 2,
    ease: 'back.inOut',
  });
});

// Play/Pause
const timeline = timelineRef.current;
if (timeline.paused()) timeline.play();
else timeline.pause();`,
};
