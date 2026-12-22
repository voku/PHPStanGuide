// Checks the PHP examples of the guide against PHPStan. Their comments are the expectation:
// - a line of code with "// PHPStan error" or "// ERROR" must be reported
// - with "// PHPStan error with bleeding edge" it must be reported only if bleeding edge is on
// - "\PHPStan\dumpType($x); // int" must dump exactly this type
// - every other line must be clean
// It also checks that PHPStan accepts the config examples and that only PHP blocks have a Run button.
//
// Usage: npm run check:examples [-- path/to/phpstan]
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const toolDir = path.dirname(fileURLToPath(import.meta.url));
const phpstan = path.resolve(process.argv[2] ?? path.join(toolDir, 'vendor/bin/phpstan'));

const PROMISED_ERROR = /^\s*[^\s/*#].*\/\/.*(PHPStan error|\bERROR\b)/;
const BLEEDING_EDGE = 'PHPStan error with bleeding edge';
const PROMISED_TYPE = /\\PHPStan\\dumpType\(.*\); \/\/ (.+)$/;
// An example that does not parse or misses a symbol never counts as the promised error.
const BROKEN_EXAMPLE = /^(phpstan\.|variable\.undefined$|(class|interface|trait|enum|function|constant)\.notFound$)/;

const loadGuide = async () => {
  const vite = await createServer({
    root: path.resolve(toolDir, '../..'),
    configFile: false,
    logLevel: 'error',
    appType: 'custom',
    optimizeDeps: { noDiscovery: true },
    server: { middlewareMode: true, hmr: false, ws: false }
  });
  try {
    const { default: CodeBlock } = await vite.ssrLoadModule('/components/CodeBlock.tsx');
    return { ...(await vite.ssrLoadModule('/constants.tsx')), ...(await vite.ssrLoadModule('/runnableCode.ts')), CodeBlock };
  } finally {
    await vite.close();
  }
};

const php = (args, options = {}) =>
  new Promise((resolve) => {
    execFile('php', args, { maxBuffer: 1e8, ...options }, (error, stdout, stderr) =>
      resolve({ failed: error !== null, stdout, stderr })
    );
  });

// Returns the reported errors by file name.
const analyse = async (cwd, paths, config = 'phpstan.neon') => {
  const { stdout, stderr } = await php(
    [phpstan, 'analyse', '-c', path.resolve(toolDir, config), '--memory-limit=1G', '--no-progress', '--error-format=json', ...paths],
    { cwd, env: { ...process.env, TMPDIR: cwd } }
  );
  let result;
  try {
    result = JSON.parse(stdout);
  } catch {
    throw new Error(`PHPStan did not return JSON:\n${stdout}${stderr}`);
  }
  if (result.errors.length > 0) throw new Error(result.errors.join('\n'));
  return new Map(Object.entries(result.files).map(([file, { messages }]) => [path.basename(file), messages]));
};

// Compares the errors of one file with the comments in the code, which starts after `offset` other lines.
const compare = (code, offset, errors = [], bleedingEdge = false) => {
  const promises = new Map(); // line => expected message, or '' for any error
  code.split('\n').forEach((line, i) => {
    const type = line.match(PROMISED_TYPE)?.[1];
    if (type) promises.set(i + 1, `Dumped type: ${type}`);
    else if (PROMISED_ERROR.test(line) && (bleedingEdge || !line.includes(BLEEDING_EDGE))) promises.set(i + 1, '');
  });
  const disagreements = [];
  for (const { line, message, identifier } of errors) {
    const promise = promises.get(line - offset);
    if (promise === '' ? !BROKEN_EXAMPLE.test(identifier) : promise === message) continue;
    const position = line > offset ? `line ${line - offset}` : `setup line ${line - 2}`;
    disagreements.push(`${position}: ${message} [${identifier}]`);
  }
  for (const [line, promise] of promises) {
    if (!errors.some((error) => error.line - offset === line)) {
      disagreements.push(`line ${line}: promised ${promise || 'an error'}, PHPStan reports none`);
    }
  }
  return disagreements;
};

// The snippets of the type reference are mostly bare docblocks: put them above a method so that PHPStan reads them.
const completeTypeExample = (example, name) => {
  if (/^(\$|\/\/)/.test(example)) return `function ${name}(mixed $arr): mixed {\n${example}\nreturn $x;\n}`;
  if (/\*\/\npublic /.test(example)) return `class ${name} extends TypeExampleParent {\n${example}\n}`;
  if (!/\*\/( \/\/.*)?$/.test(example)) return `\n${example}`;
  const params = [...example.matchAll(/@param[\w-]*\s.*?(\$\w+)(?= \*\/|\n|$)/g)].map(([, param]) => `mixed ${param}`);
  return `class ${name} {\n${example}\npublic function example(${params.join(', ')}): mixed { throw new LogicException(); }\n}`;
};

const { GUIDE_SECTIONS, PHPSTAN_TYPE_CATEGORIES, PHPSTAN_VERSION, getRunnableCode, CodeBlock } = await loadGuide();
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'phpstan-guide-'));
try {
  const version = (await php([phpstan, '--version'])).stdout.trim();
  console.log(version);
  const results = [];
  if (!version.endsWith(` ${PHPSTAN_VERSION}`)) {
    results.push({ title: 'PHPSTAN_VERSION', disagreements: [`the guide says ${PHPSTAN_VERSION}`] });
  }

  for (const block of GUIDE_SECTIONS.flatMap((section) => section.codeBlocks)) {
    const hasRunButton = renderToStaticMarkup(createElement(CodeBlock, block)).includes('phpstan.org/try');
    if (hasRunButton !== (block.language === 'php')) {
      results.push({ title: block.label, disagreements: [`Run button in a ${block.language} block: ${hasRunButton}`] });
    }
  }

  // `php -l` also finds functions that cannot be declared, but it only knows the syntax of the PHP version it runs on.
  const canLint = Number((await php(['-r', 'echo PHP_VERSION_ID;'])).stdout) >= 80400;
  if (!canLint) console.log('Skipping php -l: it needs PHP 8.4');

  // One run per block, so that a class which a block forgets to define is not found in another block.
  const blocks = GUIDE_SECTIONS.flatMap((section) =>
    section.codeBlocks
      .filter((block) => block.language === 'php')
      .map(({ label, code, setup }) => ({ title: `${section.id} / ${label}`, code: code.trim(), setup }))
  );
  results.push(...blocks);
  const queue = blocks.map((block, i) => ({ block, file: `block${i + 1}.php` }));
  const worker = async (_, i) => {
    const cwd = path.join(tmpDir, `worker${i}`);
    fs.mkdirSync(cwd);
    for (let job = queue.shift(); job; job = queue.shift()) {
      const { block, file } = job;
      const runnable = getRunnableCode(block.code, block.setup);
      fs.writeFileSync(path.join(cwd, file), runnable);
      const offset = runnable.split('\n').length - block.code.split('\n').length;
      block.disagreements = compare(block.code, offset, (await analyse(cwd, [file])).get(file));
      if (block.code.includes(BLEEDING_EDGE)) {
        const errors = (await analyse(cwd, [file], 'bleeding-edge.neon')).get(file);
        block.disagreements.push(...compare(block.code, offset, errors, true).map((text) => `with bleeding edge: ${text}`));
      }
      if (canLint) {
        const lint = await php(['-l', file], { cwd });
        if (lint.failed) block.disagreements.push(`php -l: ${(lint.stderr + lint.stdout).trim()}`);
      }
    }
  };
  await Promise.all(Array.from({ length: os.availableParallelism() }, worker));

  // Config examples: PHPStan stops with an error if it does not know a setting or cannot include a file.
  const configs = GUIDE_SECTIONS.flatMap((section) =>
    section.codeBlocks
      .filter((block) => block.language === 'yaml')
      .map(({ label, code }) => ({ title: `${section.id} / ${label}`, code, disagreements: [] }))
  );
  results.push(...configs);
  await Promise.all(configs.map(async ({ code, disagreements }, i) => {
    const cwd = path.join(tmpDir, `config${i + 1}`);
    fs.mkdirSync(cwd);
    fs.writeFileSync(path.join(cwd, 'example.neon'), code);
    fs.writeFileSync(path.join(cwd, 'example.php'), '<?php\n');
    fs.writeFileSync(path.join(cwd, 'phpstan-baseline.neon'), '');
    // The ignored errors of the example do not exist here.
    fs.writeFileSync(
      path.join(cwd, 'phpstan.neon'),
      'includes:\n    - example.neon\nparameters:\n    level: max\n    reportUnmatchedIgnoredErrors: false\n'
    );
    try {
      await analyse(cwd, ['example.php'], path.join(cwd, 'phpstan.neon'));
    } catch (error) {
      disagreements.push(error.message.trim());
    }
  }));

  // The snippets of the type reference share one run, together with the symbols they mention.
  const types = PHPSTAN_TYPE_CATEGORIES.flatMap((category) => category.types)
    .filter((entry) => entry.example)
    .map(({ type, example }, i) => ({ title: `type ${type}`, code: completeTypeExample(example, `TypeExample${i + 1}`) }));
  const typeDir = path.join(tmpDir, 'types');
  const symbols = 'type-example-symbols.php';
  fs.mkdirSync(typeDir);
  fs.copyFileSync(path.join(toolDir, symbols), path.join(typeDir, symbols));
  types.forEach(({ code }, i) => fs.writeFileSync(path.join(typeDir, `type${i + 1}.php`), `<?php\n${code}\n`));
  const typeErrors = await analyse(typeDir, ['.']);
  types.forEach((entry, i) => {
    entry.disagreements = compare(entry.code, 1, typeErrors.get(`type${i + 1}.php`));
  });
  results.push(...types, { title: symbols, disagreements: compare('', 0, typeErrors.get(symbols)) });

  const failures = results.filter(({ disagreements }) => disagreements.length > 0);
  for (const { title, disagreements } of failures) console.error(`FAIL ${title}\n  ${disagreements.join('\n  ')}`);
  console.log(
    `${blocks.length} PHP blocks, ${configs.length} configs and ${types.length} type examples checked, ${failures.length} disagree with PHPStan`
  );
  process.exitCode = failures.length > 0 ? 1 : 0;
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
