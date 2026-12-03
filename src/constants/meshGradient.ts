type MeshGradientBlob = {
  color: string;
  /**
   * Diameter in vmax — sized against the *larger* viewport axis so the field
   * still fills a tall phone screen, where vw alone leaves it tiny.
   */
  size: number;
  top: string;
  left: string;
  opacity: number;
  /** Tailwind animation utility for the idle wander. */
  drift: string;
  /** Pointer-parallax travel in px at full deflection. */
  parallax: number;
};

// Cyan / indigo family only, so the field stays cohesive instead of turning
// into a rainbow. Colours are the theme tokens' literal values — CSS vars
// can't be interpolated inside a gradient stop list.
export const MESH_GRADIENT_BLOBS: MeshGradientBlob[] = [
  {
    color: "#0e7490",
    size: 50,
    top: "-14%",
    left: "-8%",
    opacity: 0.62,
    drift: "animate-drift-a",
    parallax: 70,
  },
  {
    color: "#1e3a8a",
    size: 46,
    top: "14%",
    left: "54%",
    opacity: 0.6,
    drift: "animate-drift-b",
    parallax: 115,
  },
  {
    color: "#075985",
    size: 44,
    top: "54%",
    left: "0%",
    opacity: 0.58,
    drift: "animate-drift-c",
    parallax: 160,
  },
  {
    color: "#0369a1",
    size: 34,
    top: "-6%",
    left: "64%",
    opacity: 0.44,
    drift: "animate-drift-b",
    parallax: 95,
  },
  // A deep violet keeps the field from reading as one flat teal wash.
  {
    color: "#4c1d95",
    size: 40,
    top: "56%",
    left: "58%",
    opacity: 0.5,
    drift: "animate-drift-a",
    parallax: 140,
  },
];
