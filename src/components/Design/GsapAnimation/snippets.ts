import { advancedSnippets } from "./snippetsAdvanced";
import { basicSnippets } from "./snippetsBasics";

/**
 * The animation code for each demo, shown in the Code panel.
 *
 * Kept as strings rather than read off disk: importing a source file as raw
 * text needs bundler-specific syntax that isn't set up here. The trade-off is
 * that these have to be edited alongside the components they describe.
 */
export const snippets: Record<string, string> = {
  ...basicSnippets,
  ...advancedSnippets,
};
