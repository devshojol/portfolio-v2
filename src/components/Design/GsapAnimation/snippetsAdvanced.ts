/** Code-panel snippets for the stagger, ScrollTrigger and text demos. */
export const advancedSnippets: Record<string, string> = {
  "GSAP Stagger": `useGSAP(() => {
  gsap.to('.stagger-box', {
    y: 250,
    rotation: 360,
    borderRadius: '100%',
    ease: 'power3.inOut',
    repeat: -1,
    yoyo: true,
    stagger: {
      amount: 1.5, // total time to spread the animations over
      grid: [2, 1], // columns and rows in the grid
      axis: 'y',    // axis to stagger along
      ease: 'circ.inOut',
      from: 'center', // where the stagger starts
    },
  });
});`,

  "GSAP ScrollTrigger": `import { ScrollTrigger } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger);

const scrollRef = useRef<HTMLDivElement>(null);
// These demos scroll inside the folder window, not the page, so the
// trigger has to be pointed at that element instead of the default
// window — otherwise it watches a viewport that never moves.
const scroller = useContext(ScrollerContext);

useGSAP(
  () => {
    const container = scrollRef.current;
    if (!container) return;

    const boxes = gsap.utils.toArray<HTMLElement>(container.children);

    boxes.forEach((box, index) => {
      gsap.to(box, {
        x: 150 * (index + 4.5),
        rotation: 360,
        borderRadius: '100%',
        scale: 1.5,
        scrollTrigger: {
          trigger: box,
          scroller: scroller?.current ?? undefined,
          start: 'bottom bottom', // box bottom hits viewport bottom
          end: 'top 20%',         // box top hits 20% from the top
          scrub: true,            // ties progress to scroll position
        },
        ease: 'power1.inOut',
      });
    });
  },
  { scope: scrollRef, dependencies: [scroller] }
);`,

  "GSAP Text": `useGSAP(() => {
  gsap.to('#text', {
    ease: 'power1.inOut',
    opacity: 1,
    y: 0,
  });

  gsap.fromTo(
    '.para',
    {
      opacity: 0,
      y: 20,
    },
    {
      ease: 'power1.inOut',
      opacity: 1,
      y: 0,
      delay: 1,
      stagger: 0.1,
    }
  );
});`,
};
