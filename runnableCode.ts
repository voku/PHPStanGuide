// The text the Run button copies to the clipboard. tools/phpstan/check-examples.mjs analyses exactly this text.
export const getRunnableCode = (code: string, setup?: string): string =>
  ['<?php', ...(setup ? [setup.trim()] : []), code.trim()].join('\n\n');
