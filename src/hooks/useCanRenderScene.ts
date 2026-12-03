"use client";

import { useSyncExternalStore } from "react";
import { matches, subscribeTo } from "@/utils/mediaQuery";

/**
 * Where the WebGL hero is affordable. Phones and tablets pay for it in
 * main-thread time they don't have — a mid-range Android spends tens of
 * seconds on the starfield, postprocessing and shader compilation.
 */
const CAN_RENDER_SCENE = "(min-width: 1024px) and (pointer: fine)";
const subscribe = subscribeTo(CAN_RENDER_SCENE);

/**
 * True only on large, pointer-driven screens. Returns false during SSR and on
 * the first client render, so the three.js chunk is never even requested on
 * phones — the dynamic import only fires once this flips true.
 */
const useCanRenderScene = () =>
  useSyncExternalStore(
    subscribe,
    () => matches(CAN_RENDER_SCENE),
    () => false
  );

export default useCanRenderScene;
