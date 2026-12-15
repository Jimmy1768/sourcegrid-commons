// Explicit web imports also work when the bundler prefers ordinary .tsx files.
import type { ComponentType } from 'react';

import { GraphBlock, type GraphBlockProps } from './GraphBlock.web';
import { FractionBlock } from './PictureWithAnswers.web';

// What every renderer is given: the block's text, and the Tutor's question and
// list of answers with the state of the child's reply to them.
export type BlockProps = GraphBlockProps;
export type BlockRenderer = ComponentType<BlockProps>;

export const renderers: Readonly<Record<string, BlockRenderer>> = {
  fraction: FractionBlock,
  graph: GraphBlock,
};

// The first word of a block: its text up to the first space or line end.
export function firstWord(text: string): string {
  return text.trimStart().split(/\s/, 1)[0] ?? '';
}

// The renderer for a block, or null when its first word is not in the table.
// Only the table's own words count: a block that starts with `constructor` or
// `toString` finds nothing.
export function rendererFor(text: string): BlockRenderer | null {
  const word = firstWord(text);
  return Object.prototype.hasOwnProperty.call(renderers, word) ? renderers[word] : null;
}
