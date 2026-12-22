import React from 'react';
import { GuideExportBestPractice, GuideExportPayload, GuideExportTypeCategory, GuideSection } from './types';
import phpstanTool from './tools/phpstan/composer.json';

// All PHP examples are checked with this version, see tools/phpstan/check-examples.mjs.
export const PHPSTAN_VERSION = phpstanTool.require['phpstan/phpstan'];

// Helper components for consistent styling within the content
const P = ({ children }: { children?: React.ReactNode }) => (
  <p className="text-[1.05rem] leading-[1.8] text-slate-700 dark:text-slate-300 font-serif mb-6 selection:bg-brand-100 dark:selection:bg-brand-900/30 tracking-normal">
    {children}
  </p>
);

const Strong = ({ children }: { children?: React.ReactNode }) => (
  <strong className="font-bold text-slate-900 dark:text-white font-sans tracking-tight">{children}</strong>
);

const Code = ({ children }: { children?: React.ReactNode }) => (
  <code className="mx-0.5 px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[0.85em] font-mono font-medium text-brand-700 dark:text-brand-300 break-words shadow-sm">
    {children}
  </code>
);

const Link = ({ href, children }: { href: string; children?: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="font-medium text-brand-700 dark:text-indigo-300 underline underline-offset-4 break-words">
    {children}
  </a>
);

const SubHeader = ({ children }: { children?: React.ReactNode }) => (
  <div className="mt-10 mb-5 flex items-center gap-3">
    <div className="h-4 w-1 bg-brand-500 rounded-full"></div>
    <h3 className="text-sm font-bold font-sans uppercase tracking-widest text-slate-900 dark:text-white">
      {children}
    </h3>
  </div>
);

const List = ({ items }: { items: React.ReactNode[] }) => (
  <ul className="mb-8 space-y-3">
    {items.map((item, i) => (
      <li key={i} className="group flex items-start text-[1.05rem] text-slate-700 dark:text-slate-300 leading-relaxed font-serif">
        <span className="shrink-0 mt-2.5 mr-4 w-1.5 h-1.5 bg-slate-300 dark:bg-slate-600 rounded-full group-hover:bg-brand-500 transition-colors" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export const GUIDE_SECTIONS: GuideSection[] = [
  {
    id: 'intro',
    title: 'Introduction',
    content: (
      <>
        <P>
          <Strong>You can’t trust a string.</Strong> Or an array. Or half the type declarations you see in legacy PHP codebases.
        </P>
        <P>
          And that’s not PHP’s fault. It’s yours—if you’re still writing function signatures like the one below.
          This signature tells us nothing. Not what’s in <Code>$data</Code>, not if keys are optional, not what the return <Code>bool</Code> even means.
        </P>
        <P>
          PHPStan fixes this. With PHPDocs. Not for decoration. Not for old-school docblocks. But as strict, analyzable type contracts — guardrails for real-world codebases.
        </P>
        
        <SubHeader>Native Types vs PHPStan</SubHeader>
        <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800 mb-8 shadow-sm">
          <table className="w-full text-left text-sm font-sans">
            <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-4 font-bold text-slate-900 dark:text-white uppercase text-xs tracking-wider">Native Type</th>
                <th className="p-4 font-bold text-slate-900 dark:text-white uppercase text-xs tracking-wider">Can Do</th>
                <th className="p-4 font-bold text-brand-600 dark:text-brand-400 uppercase text-xs tracking-wider">Can't Do (PHPStan Fixes)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-[#0d1117]">
              <tr>
                <td className="p-4 font-mono text-slate-600 dark:text-slate-400 font-medium bg-slate-50/50 dark:bg-slate-800/20">string</td>
                <td className="p-4 text-slate-600 dark:text-slate-300">Ensure text input</td>
                <td className="p-4 text-slate-600 dark:text-slate-300">Check emptiness, formatting, or security</td>
              </tr>
              <tr>
                <td className="p-4 font-mono text-slate-600 dark:text-slate-400 font-medium bg-slate-50/50 dark:bg-slate-800/20">int</td>
                <td className="p-4 text-slate-600 dark:text-slate-300">Ensure integer</td>
                <td className="p-4 text-slate-600 dark:text-slate-300">Enforce bounds (positive only, min/max)</td>
              </tr>
              <tr>
                <td className="p-4 font-mono text-slate-600 dark:text-slate-400 font-medium bg-slate-50/50 dark:bg-slate-800/20">array</td>
                <td className="p-4 text-slate-600 dark:text-slate-300">Accept list/map</td>
                <td className="p-4 text-slate-600 dark:text-slate-300">Validate keys, value types, or structure</td>
              </tr>
            </tbody>
          </table>
        </div>

        <SubHeader>Why this guide?</SubHeader>
        <List items={[
          <>Catch logic errors <Strong>before</Strong> runtime</>,
          <>Document your code without duplicating logic</>,
          <>Scale PHP safely without turning everything into a typed mess</>
        ]} />

        <SubHeader>Ask PHPStan</SubHeader>
        <P>
          Not sure what PHPStan knows about a value? Write <Code>\PHPStan\dumpType($value);</Code> and run the analysis or the playground: it reports the type on that line. Remove the call afterwards. In the examples of this guide, the comment behind such a call is the type that PHPStan prints.
        </P>

        <SubHeader>Checked Version & Rule Level</SubHeader>
        <P>
          All PHP examples were checked with <Strong>PHPStan {PHPSTAN_VERSION}</Strong> at level <Code>max</Code>. The default is level 0, which misses most of the errors shown here. If PHPStan stays silent in your project, check your level first:
        </P>
        <List items={[
          <><Strong>Level 5</Strong>: The types of arguments are checked. Most comments like <Code>// PHPStan error</Code> in this guide need at least this level.</>,
          <><Strong>Level 6</Strong>: Missing types are reported, for example an <Code>array</Code> without a value type.</>,
          <><Strong>Levels 9 and 10</Strong>: <Code>mixed</Code> is checked strictly, first where you wrote it and then also where a type is missing.</>
        ]} />
        <P>
          Newer types, tags, and settings say which release added them, like “since PHPStan 2.4.0”. Some checks are only part of <Link href="https://phpstan.org/blog/what-is-bleeding-edge">bleeding edge</Link>: a preview of the next major version that you turn on in your configuration (see “Contracts & Organization”).
        </P>
      </>
    ),
    codeBlocks: [
      {
        language: 'php',
        label: 'The Problem',
        code: `function sendData(array $data): bool { // ❌ PHPStan error: what is inside $data?
    return $data !== [];
}`,
        explanation: "This function signature is risky because 'array' acts as a black box. We don't know if it contains required keys, correct value types, or if it's empty. This ambiguity forces developers to write defensive checks inside the function and leads to runtime errors if the array structure is unexpected."
      }
    ]
  },
  {
    id: 'strings',
    title: '1. String-Based Pseudo-Types',
    content: (
      <>
        <P>
          In PHP, <Code>string</Code> is a blunt instrument. It could mean "admin", "", "123", or a dangerous SQL statement.
        </P>
        <P>
          PHPStan sharpens this instrument with string pseudo-types that define intent, constraints, and trust boundaries.
        </P>
        <SubHeader>Key Types</SubHeader>
        <List items={[
          <><Code>non-empty-string</Code>: A string that cannot be <Code>''</Code>.</>,
          <><Code>non-falsy-string</Code> (alias <Code>truthy-string</Code>): Any string that is <Code>true</Code> after casting to bool — excludes <Code>''</Code> and <Code>'0'</Code>.</>,
          <><Code>numeric-string</Code>: Guaranteed to represent a number ("123.45").</>,
          <><Code>literal-string</Code>: A string known at compile-time (no user input).</>,
          <><Code>lowercase-string</Code>: A string where <Code>strtolower($s) === $s</Code>.</>,
          <><Code>uppercase-string</Code>: A string where <Code>strtoupper($s) === $s</Code>.</>,
          <><Code>decimal-int-string</Code>: A string that is a decimal integer and is cast to <Code>int</Code> as an array key (e.g. <Code>'0'</Code>, <Code>'123'</Code>, <Code>'-1'</Code>; since PHPStan 2.2.0).</>,
          <><Code>non-decimal-int-string</Code>: A string that stays a string as an array key (e.g. <Code>'+1'</Code>, <Code>'00'</Code>, <Code>'foo'</Code>; since PHPStan 2.2.0).</>,
          <><Code>class-string&lt;T&gt;</Code>: A fully-qualified class name.</>,
          <><Code>callable-string</Code>: Any string that PHP considers a valid callable.</>
        ]} />
        <SubHeader>Combined Forms</SubHeader>
        <P>
          The non-empty, case, and literal modifiers can be combined, e.g. <Code>non-empty-lowercase-string</Code>, <Code>non-empty-uppercase-string</Code>, <Code>non-empty-literal-string</Code>.
        </P>
        <SubHeader>Safer Array Keys</SubHeader>
        <P>
          PHP turns the array key <Code>'42'</Code> into the integer <Code>42</Code>, so even an <Code>array&lt;string, int&gt;</Code> can contain integer keys. The setting <Code>reportUnsafeArrayStringKeyCasting</Code> (since PHPStan 2.2.0) makes this visible: with <Code>detect</Code>, a key that you read from such an array is <Code>int|non-decimal-int-string</Code>; with <Code>prevent</Code>, such an array only accepts keys that stay strings. The PHPStan docs call this setting highly experimental.
        </P>
      </>
    ),
    codeBlocks: [
      {
        language: 'php',
        label: 'non-empty-string',
        setup: `function saveToDatabase(string $username): void {
    echo $username;
}`,
        code: `/**
 * @param non-empty-string $username
 */
function setUsername(string $username): void {
    // Safe, PHPStan guarantees it's not ''
    saveToDatabase($username);
}

setUsername('alice'); // OK
setUsername(''); // PHPStan error`,
        explanation: "By typing $username as `non-empty-string`, you enforce validation at the static analysis level. You no longer need to check `if ($username === '')` inside the function, because PHPStan reports an error if an empty string is passed. Nothing stops the code at runtime, so keep the validation where untrusted input enters your application."
      },
      {
        language: 'php',
        label: 'literal-string (SQL Safety)',
        setup: `final class DB {
    /** @param literal-string $sql */
    public static function raw(string $sql): void {
        echo $sql;
    }
}`,
        code: `/**
 * @param literal-string $sqlQuery
 */
function runQuery(string $sqlQuery): void {
    DB::raw($sqlQuery); // Only compile-time constants allowed
}

runQuery("SELECT * FROM users"); // OK
runQuery($_GET['query']); // PHPStan error`,
        explanation: "`literal-string` helps ensure the SQL fragment is authored in code instead of assembled from untrusted input. That's useful for constraining dangerous dynamic query building, but it still does not replace parameterized queries for user-supplied values."
      },
      {
        language: 'php',
        label: 'callable-string',
        code: `/**
 * @param callable-string $callback
 */
function invoke(string $callback): void {
    $callback(); // Callable, but nothing is known about its parameters
}

invoke('phpversion'); // OK
invoke('undefinedFunction'); // PHPStan error`,
        explanation: "Unlike a regular string, `callable-string` guarantees that the string value corresponds to a valid, defined function name. It says nothing about the signature: `invoke('trim')` passes too, but throws an ArgumentCountError at runtime because `trim()` needs an argument. Use `callable(): mixed` to have the parameters checked as well."
      },
      {
        language: 'php',
        label: 'Intersection with Literals',
        code: `/**
 * @param (literal-string&'database_host') $configKey
 */
function getConfig(string $configKey): mixed {
    return $_ENV[$configKey] ?? null;
}

getConfig('database_host'); // OK
getConfig('other_key'); // PHPStan error`,
        explanation: "This advanced type uses an intersection (`&`) to enforce that the variable must be BOTH a `literal-string` AND specifically the value `'database_host'`. It's a way to enforce magic strings at a granular level."
      },
      {
        language: 'php',
        label: 'Case-Constrained Strings',
        code: `/**
 * @param non-empty-lowercase-string $slug
 * @param uppercase-string           $countryCode
 */
function createRoute(string $slug, string $countryCode): string {
    // PHPStan guarantees $slug is lowercase and not empty
    // and $countryCode is fully uppercase
    return "/$countryCode/$slug";
}

echo createRoute('my-article', 'DE');   // OK
echo createRoute('My-Article', 'DE');   // PHPStan error — mixed case slug
echo createRoute('my-article', 'de');   // PHPStan error — lowercase country code`,
        explanation: "`lowercase-string` and `uppercase-string` (and their `non-empty-*` variants) enforce casing at the type level without any runtime `strtolower()` calls. Combine them with `non-empty-` to rule out empty strings at the same time."
      },
      {
        language: 'php',
        label: 'Array Key String Types',
        code: `/**
 * @param decimal-int-string     $numericKey  // '0', '42', '-1'
 * @param non-decimal-int-string $stringKey   // '+1', '00', 'foo'
 * @return non-empty-array<int|string, string>
 */
function demonstrateArrayKeys(string $numericKey, string $stringKey): array {
    $arr = [];
    $arr[$numericKey] = 'a'; // key stored as int  — 0, 42, -1
    $arr[$stringKey]  = 'b'; // key stored as string — '+1', '00', 'foo'
    return $arr;
}`,
        explanation: "`decimal-int-string` covers strings that PHP silently converts to integer array keys (like `'42'`). `non-decimal-int-string` covers strings that stay as string keys (like `'+1'` or `'foo'`). These types are useful when dealing with mixed-key arrays or when you need to reason about PHP's coercion rules precisely."
      }
    ],
    quiz: {
      question: "Which type is best for restricting a raw query argument to developer-authored strings?",
      options: [
        { text: "string", isCorrect: false, explanation: "Native string allows any input, including malicious user data." },
        { text: "literal-string", isCorrect: true, explanation: "It restricts the argument to compile-time strings, which reduces risk from dynamic input, though you still need parameterized queries for values." },
        { text: "non-empty-string", isCorrect: false, explanation: "User input can be non-empty but still malicious." }
      ]
    }
  },
  {
    id: 'numeric',
    title: '2. Numeric & Range Types',
    content: (
      <>
        <P>
          A parameter like <Code>int $page</Code> tells you nothing. Is 0 okay? -1? 
          PHPStan’s numeric pseudo-types embed actual constraints in the signature.
        </P>
        <SubHeader>Key Types</SubHeader>
        <List items={[
          <><Code>positive-int</Code>: Integer {'>'} 0.</>,
          <><Code>negative-int</Code>: Integer {'<'} 0.</>,
          <><Code>non-negative-int</Code>: Integer {'>='} 0 (includes zero).</>,
          <><Code>non-positive-int</Code>: Integer {'<='} 0 (includes zero).</>,
          <><Code>non-zero-int</Code>: Any integer except 0.</>,
          <><Code>int&lt;0, 100&gt;</Code>: Integer within an explicit range.</>,
          <><Code>int&lt;min, 100&gt;</Code>: Integer with only an upper bound (any integer up to 100).</>,
          <><Code>int&lt;50, max&gt;</Code>: Integer with only a lower bound (any integer from 50 up).</>,
          <><Code>numeric</Code>: <Code>int</Code>, <Code>float</Code>, or <Code>numeric-string</Code>.</>
        ]} />
        <SubHeader>Integer Masks</SubHeader>
        <P>
          Some functions accept a bitmask built by OR-ing integer constants together. PHPStan can statically verify the allowed combinations:
        </P>
        <List items={[
          <><Code>int-mask&lt;1, 2, 4&gt;</Code>: Values composable from the listed integers (plus <Code>0</Code>).</>,
          <><Code>int-mask-of&lt;1|2|4&gt;</Code>: Same, written as a union.</>,
          <><Code>int-mask-of&lt;Flags::FLAG_*&gt;</Code>: Uses all constants matching the wildcard.</>
        ]} />
        <SubHeader>Float Ranges</SubHeader>
        <P>
          Since PHPStan 2.3.6, floats can be limited too. The bounds are inclusive and can be written as floats or integers:
        </P>
        <List items={[
          <><Code>positive-float</Code> / <Code>negative-float</Code>: Float {'>'} 0 / {'<'} 0.</>,
          <><Code>non-negative-float</Code> / <Code>non-positive-float</Code>: Float {'>='} 0 / {'<='} 0.</>,
          <><Code>float&lt;0.0, 1.0&gt;</Code>: Float within an explicit range.</>,
          <><Code>float&lt;min, 100.0&gt;</Code> / <Code>float&lt;0.5, max&gt;</Code>: Float with only an upper / a lower bound.</>,
          <><Code>finite-float</Code>: Any float except <Code>INF</Code>, <Code>-INF</Code>, and <Code>NAN</Code>.</>
        ]} />
      </>
    ),
    codeBlocks: [
      {
        language: 'php',
        label: 'positive-int',
        setup: `final class User {
    public function __construct(public int $id) {}

    public static function find(int $id): self {
        return new self($id);
    }
}`,
        code: `/**
 * @param positive-int $userId
 */
function getUser(int $userId): User {
    return User::find($userId);
}

getUser(42); // OK
getUser(0); // PHPStan error`,
        explanation: "`positive-int` is perfect for database IDs which typically start at 1. It prevents 'off-by-one' errors and invalid ID queries by statically ensuring zero or negative numbers can never be passed."
      },
      {
        language: 'php',
        label: 'Range Constraints',
        code: `/**
 * @param int<1, 10> $rating
 */
function setUserRating(int $rating): void {
    // Only 1–10 allowed
}
setUserRating(10); // OK 
setUserRating(20); // PHPStan error`,
        explanation: "Using `int<1, 10>` documents the domain logic directly in the type system. The static analyzer will catch any attempt to pass an invalid rating (like 20 or 0) instantly, removing the need for `if ($rating < 1 || $rating > 10)` runtime checks."
      },
      {
        language: 'php',
        label: 'Loose Numeric',
        code: `/**
 * @param numeric $value
 */
function normalize($value): float {
    return (float) $value;
}

echo normalize("5.4"); // OK
echo normalize(3); // OK
echo normalize("not a number"); // PHPStan error`,
        explanation: "`numeric` is a loose type that accepts integers, floats, and numeric strings (like '12.34'). It's useful for handling data from sources like CSVs or generic APIs where numbers might be strings but need to be treated mathematically."
      },
      {
        language: 'php',
        label: 'Unbounded Range (min / max)',
        code: `/**
 * @param int<min, -1> $debt   // any negative integer
 * @param int<0, max>  $index  // any non-negative integer
 */
function adjustBalance(int $debt, int $index): void {
    // PHPStan enforces the direction of each bound
}

adjustBalance(-50, 0); // OK
adjustBalance(10, 5);  // PHPStan error for $debt`,
        explanation: "The special `min` and `max` sentinels let you express one-sided bounds. `int<min, -1>` means 'any strictly negative integer', and `int<0, max>` means 'any non-negative integer'. These are more readable than `negative-int` when you need a partial range."
      },
      {
        language: 'php',
        label: 'Integer Masks (Bitmasks)',
        code: `class JsonFlags {
    public const PRETTY  = JSON_PRETTY_PRINT;      // 128
    public const UNICODE = JSON_UNESCAPED_UNICODE; // 256
    public const SLASHES = JSON_UNESCAPED_SLASHES; // 64
}

/**
 * @param int-mask-of<JsonFlags::*> $flags
 */
function encodeJson(mixed $data, int $flags = 0): string {
    // Without JSON_THROW_ON_ERROR the return type would be string|false
    return json_encode($data, $flags | JSON_THROW_ON_ERROR);
}

$data = ['id' => 1];
encodeJson($data, JsonFlags::PRETTY | JsonFlags::UNICODE); // OK
encodeJson($data, 999); // PHPStan error: not a valid bitmask`,
        explanation: "`int-mask-of<Flags::*>` restricts the parameter to values that can be built by OR-ing the listed constants together (including 0). It's the correct type for bitmask flags like `JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE`. PHPStan will reject any integer that cannot be composed from those constants."
      },
      {
        language: 'php',
        label: 'Float Ranges',
        code: `/**
 * @param float<0.0, 1.0> $opacity
 */
function setOpacity(float $opacity): void {
    echo $opacity;
}

/**
 * @param finite-float $ratio
 */
function showRatio(float $ratio): void {
    echo $ratio;
}

setOpacity(0.5); // OK
setOpacity(1.5); // PHPStan error
showRatio(INF);  // PHPStan error

function useInput(float $input): void {
    setOpacity($input); // PHPStan error: can be any float

    if ($input >= 0.0 && $input <= 1.0) {
        setOpacity($input); // OK
    }

    if (is_finite($input)) {
        showRatio($input); // OK
    }
}`,
        explanation: "Use float ranges for prices, ratios, or an opacity. You don't need a special check: a comparison with both bounds narrows `$input` to `float<0.0, 1.0>`, and `is_finite()` narrows it to `finite-float`. Don't be surprised by the error messages: PHPStan prints `positive-float` as `float<5.0E-324, max>`, because this is the smallest float above zero."
      }
    ],
    quiz: {
      question: "You need a type for a database ID that starts at 1. What do you use?",
      options: [
        { text: "int", isCorrect: false, explanation: "Allows negative numbers and zero." },
        { text: "positive-int", isCorrect: true, explanation: "Strictly enforces values > 0." },
        { text: "non-negative-int", isCorrect: false, explanation: "Allows 0, which is usually not a valid DB ID." }
      ]
    }
  },
  {
    id: 'arrays',
    title: '3. Array & List Pseudo-Types',
    content: (
      <>
        <P>
          <Code>array</Code> is a wildcard. It’s uselessly vague. PHPStan gives you tools to lock it down.
        </P>
        <SubHeader>Key Types</SubHeader>
        <List items={[
          <><Code>list&lt;T&gt;</Code>: Indexed from 0, consecutive integers (0, 1, 2...).</>,
          <><Code>non-empty-list&lt;T&gt;</Code>: A list guaranteed to have at least one element.</>,
          <><Code>array&lt;Key, Value&gt;</Code>: Associative map (e.g. <Code>array&lt;string, User&gt;</Code>).</>,
          <><Code>array{'{'}key: T, other: U{'}'}</Code>: Defined shape (like a struct).</>,
          <><Code>array{'{'}key: T, ...{'}'}</Code>: Unsealed shape: the listed keys plus any others (since PHPStan 2.2).</>
        ]} />
        <SubHeader>Sealed vs Unsealed Shapes</SubHeader>
        <P>
          <Code>array{'{'}id: int{'}'}</Code> has only the key <Code>id</Code>. However, PHPStan still accepts an array with more keys for it, unless you use bleeding edge. If other keys are welcome, say so with <Code>...</Code> at the end (since PHPStan 2.2):
        </P>
        <List items={[
          <><Code>array{'{'}id: int, ...&lt;string, scalar&gt;{'}'}</Code>: Limits the other keys and values.</>,
          <><Code>list{'{'}int, string, ...&lt;int&gt;{'}'}</Code>: A tuple with any number of integers at the end.</>,
          <><Code>array{'{'}a: int, ...{'}'}&array{'{'}b: string, ...{'}'}</Code>: Combines two shapes, for example two type aliases. Without <Code>...</Code>, no array can be both.</>
        ]} />
        <SubHeader>Offset Access Types</SubHeader>
        <P>
          PHPStan can extract the type of a specific key from an array shape using bracket notation.
          This is particularly powerful when combined with <Code>key-of&lt;T&gt;</Code> and generics:
        </P>
        <List items={[
          <><Code>MyArray['bar']</Code>: Returns the type of key <Code>'bar'</Code> in a <Code>@phpstan-type</Code> alias.</>,
          <><Code>T[K]</Code>: Returns the type of key <Code>K</Code> in a generic array type <Code>T</Code>.</>,
          <><Code>key-of&lt;T&gt;</Code>: Union of all valid keys in <Code>T</Code>.</>
        ]} />
        <P>
          Since PHPStan 2.4.0, the key of an array type can declare the template itself. Each key then has its own value type:
        </P>
        <List items={[
          <><Code>array&lt;K of key-of&lt;Config&gt;, Config[K]&gt;</Code>: Any part of the shape <Code>Config</Code>, for example a set of overrides.</>,
          <><Code>class-string-map&lt;T of Foo, T&gt;</Code>: Every class name maps to an instance of that class, for example in a service container.</>
        ]} />
      </>
    ),
    codeBlocks: [
      {
        language: 'php',
        label: 'List vs Shape',
        code: `/**
 * @return list<string>
 */
function getIds(): array {
    return ['a', 'b', 'c']; // 0-indexed
}

/**
 * @return array{status: bool, message: string}
 */
function response(): array {
    return ['status' => true, 'message' => 'OK'];
}`,
        explanation: "`list<string>` guarantees a sequence (like a JSON array), ensuring you can loop over it without worrying about string keys. `array{status: bool, message: string}` defines a strict 'shape' (like a C struct or JSON object), ensuring both keys exist and have the correct types."
      },
      {
        language: 'php',
        label: 'Sealed vs Unsealed Shapes',
        code: `/**
 * @param array{id: int, ...<string, scalar>} $row
 */
function saveRow(array $row): void {
    foreach ($row as $column => $value) {
        echo "$column: $value";
    }
}

saveRow(['id' => 1, 'name' => 'Alice', 'active' => true]); // OK
saveRow(['id' => 1, 'tags' => ['a', 'b']]); // PHPStan error: not a scalar

/**
 * @param array{id: int} $row
 */
function saveId(array $row): void {
    echo $row['id'];
}

saveId(['id' => 1, 'name' => 'Alice']); // PHPStan error with bleeding edge`,
        explanation: "`...<string, scalar>` allows more keys, but still checks their values. The last line shows the difference between the default and bleeding edge: `array{id: int}` does not mention the key `name`, but PHPStan only reports the call if you turned on bleeding edge. If you want to accept such arrays, write `array{id: int, ...}`."
      },
      {
        language: 'php',
        label: 'Non-Empty List',
        code: `/**
 * @param non-empty-list<string> $emails
 */
function notify(array $emails): void {
    foreach ($emails as $email) {
        mail($email, 'Subject', 'Hello!');
    }
}`,
        explanation: "`non-empty-list` combines two guarantees: strict 0-indexed sequential keys (list) and the existence of at least one element. This eliminates the need to check `if (empty($emails))` inside the function, as PHPStan ensures an empty array can never be passed."
      },
      {
        language: 'php',
        label: 'Advanced Shapes (Optional vs Nullable)',
        code: `/**
 * @param array{
 *   id: int,
 *   name: string,
 *   email?: string,      // Key might be missing
 *   avatar: string|null, // Key exists, value is string or null
 *   meta?: array{active: bool} // Nested optional shape
 * } $user
 */
function processUser(array $user): void {
    // ⚠️ Optional keys must be checked
    echo $user['email']; // PHPStan error: Offset 'email' might not exist

    echo $user['email'] ?? 'default@example.com'; // OK

    // ✅ Nullable keys are safe to access, but need null check
    if ($user['avatar'] !== null) {
        echo $user['avatar'];
    }
}`,
        explanation: "This distinguishes between an *optional key* (`key?: type`) and a *nullable value* (`key: type|null`). Optional keys might cause 'Undefined Array Key' errors if accessed directly, whereas nullable keys always exist but might hold `null`. Use `??` for optional keys and strict `null` checks for nullable values."
      },
      {
        language: 'php',
        label: 'Offset Access (T[K] & MyArray[\'key\'])',
        code: `/**
 * @phpstan-type UserRow array{id: int, name: string, email: string}
 */
class UserTable
{
    /**
     * @return UserRow['email']   // resolves to 'string'
     */
    public function getEmail(int $userId): string
    {
        return ''; // PHPStan knows this must be a string
    }
}

/**
 * @template T of array<string, mixed>
 */
trait AttributeTrait
{
    /**
     * @template K of key-of<T>
     * @param K     $key
     * @param T[K]  $value   // type of the value at key K
     */
    public function set(string $key, mixed $value): void {}

    /**
     * @template K of key-of<T>
     * @param K $key
     * @return T[K]|null
     */
    public function get(string $key): mixed { return null; }
}`,
        explanation: "Offset access (`T[K]`) extracts the type of a specific key from a generic array type at the PHPDoc level. Combined with `key-of<T>` and templates it creates strongly-typed attribute/property bags where PHPStan knows the exact return type of `get('name')` without any extra type assertions."
      },
      {
        language: 'php',
        label: 'Value Types That Depend on the Key',
        code: `/**
 * @phpstan-type Config array{debug: bool, name: string, retries: int}
 */
final class Settings {
    /** @param array<K of key-of<Config>, Config[K]> $values */
    public function __construct(private array $values) {}

    public function dump(): void {
        \\PHPStan\\dumpType($this->values['name'] ?? null); // string|null

        foreach ($this->values as $value) {
            \\PHPStan\\dumpType($value); // bool|int|string
        }
    }
}

$settings = new Settings(['name' => 'shop', 'retries' => 3]); // OK
$settings = new Settings(['retries' => 'three']); // PHPStan error

/** @param class-string-map<T of object, T> $services */
function getTimezone(array $services): DateTimeZone {
    return $services[DateTimeZone::class] ?? new DateTimeZone('UTC'); // OK
}`,
        explanation: "`K of key-of<Config>` declares a template inside the array type, so no `@template` tag is needed. `K` stands for the key you access: `$values['name']` is a string and `$values['retries']` is an integer. In a loop the key is not known, so you get the union of all value types. `class-string-map<T of object, T>` does the same for class names."
      }
    ],
    quiz: {
      question: "Which type should you use for a JSON response with specific fields 'success' and 'data'?",
      options: [
        { text: "array<string, mixed>", isCorrect: false, explanation: "Too vague; doesn't guarantee keys exist." },
        { text: "array{success: bool, data: mixed}", isCorrect: true, explanation: "Names the required keys and the type of each value." },
        { text: "list<mixed>", isCorrect: false, explanation: "Implies a sequential numerical array." }
      ]
    }
  },
  {
    id: 'object-shapes',
    title: '4. Object Shapes',
    content: (
      <>
        <P>
          Just like array shapes define strict structures for arrays, object shapes let you specify exact public property types on objects.
        </P>
        <P>
          Object shapes are powerful for modeling data structures that use public properties instead of arrays. They're especially useful when working with stdClass objects or when you need to validate the structure of generic objects.
        </P>
        <SubHeader>Key Types</SubHeader>
        <List items={[
          <><Code>object{'{'}foo: int, bar: string{'}'}</Code>: Object with required public properties.</>,
          <><Code>object{'{'}foo: int, bar?: string{'}'}</Code>: Object with optional property bar.</>,
          <><Code>object{'{'}foo: int{'}'}&stdClass</Code>: Object shape intersected with stdClass for writable properties.</>
        ]} />
        <SubHeader>Read-Only vs Writable</SubHeader>
        <P>
          By default, object shape properties are <Strong>read-only</Strong>. To make them writable, intersect with a concrete class like <Code>stdClass</Code>.
        </P>
      </>
    ),
    codeBlocks: [
      {
        language: 'php',
        label: 'Basic Object Shape',
        code: `/**
 * @return object{id: int, name: string, active: bool}
 */
function getUser(): object {
    return (object) ['id' => 1, 'name' => 'Alice', 'active' => true];
}

$user = getUser();
echo $user->name; // PHPStan knows this is a string`,
        explanation: "Object shapes allow you to define precise types for objects with public properties. PHPStan will ensure that the returned object has at least these properties with the correct types, providing full IDE autocomplete and type safety. Build the object with an `(object) [...]` cast: PHPStan does not collect properties that are assigned one by one to a `new stdClass()`, so returning that object is reported."
      },
      {
        language: 'php',
        label: 'Optional Properties',
        code: `/**
 * @param object{name: string, email?: string, avatar?: string} $profile
 */
function displayProfile(object $profile): void {
    echo $profile->name; // Always safe
    
    // Optional properties need existence checks
    if (isset($profile->email)) {
        echo $profile->email;
    }
}`,
        explanation: "Just like array shapes, object shapes support optional properties using the `?` suffix. Optional properties might not exist on the object, so you need to check their existence before accessing them."
      },
      {
        language: 'php',
        label: 'Writable Object Shapes',
        code: `/**
 * @return object{id: int, name: string}&stdClass
 */
function createUser(): object {
    return (object) ['id' => 1, 'name' => 'Bob'];
}

$user = createUser();
$user->name = 'Updated'; // OK - writable due to &stdClass
echo $user->name;`,
        explanation: "Intersecting an object shape with `stdClass` (or another concrete class) makes the properties writable. Without this intersection, PHPStan treats object shape properties as read-only to maintain type safety."
      },
      {
        language: 'php',
        label: 'Complex Object Shapes with Lists',
        code: `/**
 * @return list<object{alr_text: string, alr_id: int}&stdClass>
 */
function getAlerts(): array {
    return [
        (object)['alr_text' => 'Warning', 'alr_id' => 1],
        (object)['alr_text' => 'Error', 'alr_id' => 2],
    ];
}

foreach (getAlerts() as $alert) {
    // PHPStan knows $alert has alr_text (string) and alr_id (int)
    echo "{$alert->alr_id}: {$alert->alr_text}";
}`,
        explanation: "You can combine object shapes with list types to represent collections of structured objects. This is common when working with database results that return stdClass objects with specific properties."
      }
    ],
    quiz: {
      question: "How do you make object shape properties writable?",
      options: [
        { text: "object{name: string, writable: true}", isCorrect: false, explanation: "There's no 'writable' property modifier in object shapes." },
        { text: "object{name: string}&stdClass", isCorrect: true, explanation: "Intersecting with a concrete class like stdClass makes properties writable." },
        { text: "object{name!: string}", isCorrect: false, explanation: "The '!' operator doesn't exist for object shapes." }
      ]
    }
  },
  {
    id: 'objects',
    title: '5. Object & Class Types',
    content: (
      <>
        <P>Make your objects speak their real shape.</P>
        <SubHeader>Key Types</SubHeader>
        <List items={[
          <><Code>object</Code>: Completely generic (avoid if possible).</>,
          <><Code>self</Code>: The class this is written in.</>,
          <><Code>$this</Code>: The current instance’s real type (useful for chaining).</>,
          <><Code>static</Code>: The class called at runtime (Late Static Binding).</>,
          <><Code>class-string&lt;T&gt;</Code>: A string that is a fully-qualified class name.</>
        ]} />
        <SubHeader>class-string Family</SubHeader>
        <P>
          There is a variant of <Code>class-string</Code> for each kind of type, but PHPStan only enforces the one for enums:
        </P>
        <List items={[
          <><Code>interface-string</Code> (alias of <Code>class-string</Code>): Documents that you expect an interface name. PHPStan accepts any class name. Generic variant <Code>interface-string&lt;T&gt;</Code> also works.</>,
          <><Code>trait-string</Code> (alias of <Code>class-string</Code>): Documents that you expect a trait name. PHPStan accepts any class name.</>,
          <><Code>enum-string</Code>: The string is a class name of a PHP 8.1+ enum. Equivalent to <Code>class-string&lt;UnitEnum&gt;</Code>. Generic variant <Code>enum-string&lt;T&gt;</Code> further narrows the enum type.</>
        ]} />
        <SubHeader>Union & Intersection Types</SubHeader>
        <P>
          Combine types to express complex relationships.
        </P>
        <List items={[
          <><Strong>Union (<Code>A | B</Code>)</Strong>: Satisfies <Strong>at least one</Strong> constraint. (e.g. <Code>User|null</Code>).</>,
          <><Strong>Intersection (<Code>A & B</Code>)</Strong>: Must satisfy <Strong>all</Strong> constraints. (PHP 8.1+).</>,
          <><Strong>Complex</Strong>: <Code>(A & B) | C</Code> (Group with parentheses).</>
        ]} />
        <SubHeader>Sealed Types</SubHeader>
        <P>
          <Code>@phpstan-sealed Circle|Square</Code> above an interface or class lists the types that may implement or extend it (since PHPStan 2.1.18). PHPStan then knows all cases, just like with an enum.
        </P>
      </>
    ),
    codeBlocks: [
      {
        language: 'php',
        label: 'Method Chaining',
        code: `trait Loggable {
    /** @return $this */
    public function log(string $msg): self {
        echo "[LOG] $msg";
        return $this;
    }
}`,
        explanation: "Using `@return $this` is crucial for traits or base classes. It tells PHPStan that the method returns the exact instance it was called on (e.g., an instance of `User` utilizing the trait), rather than just the trait or base class type, allowing fluent method chaining."
      },
      {
        language: 'php',
        label: 'Intersection & Union',
        setup: `interface Content {
    public function getTitle(): string;
}
interface Publishable {
    public function publish(): void;
}
interface AdminOverride {
    public function forcePublish(): void;
}`,
        code: `/**
 * @param (Content & Publishable)|AdminOverride $item
 */
function publish(object $item): void {
    if ($item instanceof AdminOverride) {
        $item->forcePublish();
        return;
    }
    
    // PHPStan knows $item is Content AND Publishable here
    $item->getTitle(); 
    $item->publish();
}`,
        explanation: "This demonstrates complex type algebra. The input can be EITHER an object implementing both `Content` and `Publishable`, OR an instance of `AdminOverride`. Parentheses `()` are used to group the intersection before applying the union."
      },
      {
        language: 'php',
        label: 'Static vs Self',
        code: `/** @phpstan-consistent-constructor */
class Repository {
    /** @return static */
    public static function new(): static {
        return new static(); // Returns child class if called on child
    }
}
class UserRepository extends Repository {}
$userRepo = UserRepository::new(); // Inferred as UserRepository`,
        explanation: "The `static` return type supports Late Static Binding. If you extend `Repository`, calling `UserRepository::new()` will return `UserRepository`, not the parent `Repository`. `self` would strictly return the class where the method is defined. A child class could declare a constructor with other parameters, so PHPStan reports `Unsafe usage of new static()` unless you add `@phpstan-consistent-constructor`: then it checks the constructors of all child classes instead."
      },
      {
        language: 'php',
        label: 'Dynamic Instantiation',
        setup: `class Service {}`,
        code: `/**
 * @template T of Service
 * @param class-string<T> $class
 * @return T
 */
function create(string $class): object {
    return new $class(); // Strongly typed return
}`,
        explanation: "`class-string<T>` is a powerhouse for Dependency Injection. It ensures that the string passed is not just any text, but a valid class name that specifically extends `Service`. The return type `T` then matches that specific class, giving you full IDE autocomplete on the result."
      },
      {
        language: 'php',
        label: 'enum-string / interface-string',
        code: `/**
 * @param enum-string<BackedEnum> $enumClass
 * @return list<int|string>
 */
function getEnumValues(string $enumClass): array {
    return array_column($enumClass::cases(), 'value');
}

/**
 * @param interface-string<Countable> $iface
 */
function describeInterface(string $iface): string {
    return "Interface: $iface";
}

echo describeInterface(ArrayObject::class); // OK, although it is a class
getEnumValues(ArrayObject::class); // PHPStan error: not an enum`,
        explanation: "`enum-string` ensures the string is a PHP 8.1+ enum class name. `interface-string<T>` and `trait-string` are plain aliases of `class-string`: they make your API self-documenting, but PHPStan does not check that the name belongs to an interface or a trait. `ArrayObject` implements `Countable`, so it passes as `interface-string<Countable>`."
      },
      {
        language: 'php',
        label: 'Sealed Types',
        code: `/** @phpstan-sealed Circle|Square */
interface Shape {}

final class Circle implements Shape {
    public function __construct(public float $radius) {}
}

final class Square implements Shape {
    public function __construct(public float $width) {}
}

final class Triangle implements Shape {} // PHPStan error: not in the list

function getArea(Shape $shape): float {
    return match (true) { // No default needed
        $shape instanceof Circle => M_PI * $shape->radius ** 2,
        $shape instanceof Square => $shape->width ** 2,
    };
}`,
        explanation: "PHP has no sealed classes, but PHPStan checks the tag: a class that is not in the list must not implement the interface. The `match` needs no `default`, because there is no other `Shape`. If you add `Triangle` to the list, PHPStan reports every `match` that does not handle it yet."
      }
    ]
  },
  {
    id: 'callables',
    title: '6. Callable Types',
    content: (
      <>
        <P>Just saying <Code>callable</Code> is not enough. Document the signature.</P>
        <P><Strong>Basic syntax</Strong>: <Code>callable(ParamTypes): ReturnType</Code></P>
        <SubHeader>Full Syntax Reference</SubHeader>
        <List items={[
          <><Code>callable(int, int): string</Code> — accepts two integers, returns a string</>,
          <><Code>callable(int, int=): string</Code> — second param is optional</>,
          <><Code>callable(string &amp;$bar): mixed</Code> — param passed by reference</>,
          <><Code>callable(float ...$floats): (int|null)</Code> — variadic params</>,
          <><Code>\Closure(int, int): string</Code> — narrower Closure type (preferred over callable)</>,
          <><Code>pure-callable(int): string</Code> — callable with no side effects</>,
          <><Code>pure-Closure(int): string</Code> — Closure with no side effects</>,
          <><Code>Closure&lt;T&gt;(T, int): T</Code> — generic Closure with type parameter</>,
          <><Code>Closure&lt;T of Foo&gt;(T): T</Code> — generic Closure with bounded type parameter</>
        ]} />
        <SubHeader>Blind Spot: Callable Strings</SubHeader>
        <P>
          <Code>callable-string</Code> means any string PHP considers a valid callable. It works for global function names, but private methods or closures captured via <Code>{`$this->method(...)`}</Code> are <Strong>not</Strong> callable strings. Prefer <Code>\Closure</Code> or typed <Code>callable(...)</Code> syntax for precise contracts.
        </P>
      </>
    ),
    codeBlocks: [
      {
        language: 'php',
        label: 'Callable Signature',
        code: `/**
 * @param callable(int, string): bool $validator
 */
function process(callable $validator): void {
    $result = $validator(123, 'abc');
    // PHPStan knows $result is bool
}`,
        explanation: "Standard `callable` is a black box. `callable(int, string): bool` defines a strict contract: the function must accept an integer and a string, and return a boolean. This prevents runtime crashes caused by passing a callback that expects different arguments."
      },
      {
        language: 'php',
        label: 'Trap: callable-string',
        code: `class Handler {
    private function doIt(): void {}

    public function getCallbackName(): callable {
        return 'doIt'; // ❌ PHPStan error: not a callable string
    }

    public function getCallback(): callable {
        // ✅ Correct: First-class callable syntax
        return $this->doIt(...);
    }
}`,
        explanation: "Many developers try to return the string method name. But `callable-string` implies it can be called *from where it is used*. Private methods cannot. Using `Closure` (via `$this->method(...)`) captures the scope correctly."
      },
      {
        language: 'php',
        label: 'Optional, By-Ref & Variadic Params',
        code: `/**
 * @param callable(string, int=): string $formatter  // 2nd param optional
 * @param callable(int &$out): void     $mutator     // by-reference param
 * @param callable(float...): float     $reducer     // variadic floats
 */
function applyAll(callable $formatter, callable $mutator, callable $reducer): void {
    echo $formatter('hello');           // OK without 2nd arg
    echo $formatter('hello', 42);       // OK with 2nd arg

    $val = 0;
    $mutator($val);                     // $val may change

    echo $reducer(1.0, 2.0, 3.0);      // variadic call
}`,
        explanation: "PHPStan supports the full PHP callable syntax in PHPDocs. Use `param=` for optional parameters, `&$param` for pass-by-reference, and `...$params` or just `...` for variadic arguments. This level of precision removes the need for inline type assertions after each call."
      },
      {
        language: 'php',
        label: 'pure-Closure',
        code: `/**
 * @param list<int>                 $ids
 * @param pure-Closure(int): string $label
 * @return array<int, string>
 */
function labelsById(array $ids, \\Closure $label): array {
    $labels = [];
    foreach ($ids as $id) {
        // $label has no side effects, so it is safe to skip the call for a repeated ID
        $labels[$id] ??= $label($id);
    }
    return $labels;
}

$users = labelsById([1, 2, 1], fn (int $id): string => "user-$id"); // OK
$orders = labelsById([1, 2, 1], function (int $id): string { // PHPStan error: echo is a side effect
    echo $id;
    return "order-$id";
});`,
        explanation: "`pure-Closure` tells PHPStan the closure has no side effects, so it is safe to skip or repeat a call. It is a PHPDoc-only type: the native type stays `\\Closure`."
      },
      {
        language: 'php',
        label: 'Closure(T) vs. Generic Closure<T>',
        code: `/**
 * T belongs to sortWith(): the comparator gets the type of the items.
 *
 * @template T
 * @param \\Closure(T, T): int $comparator
 * @param list<T>             $items
 * @return list<T>
 */
function sortWith(\\Closure $comparator, array $items): array {
    usort($items, $comparator);
    return $items;
}

/**
 * T belongs to the closure: it has to work for every type.
 *
 * @param \\Closure<T>(T): list<T> $wrap
 * @return array{list<int>, list<string>}
 */
function wrapBoth(\\Closure $wrap): array {
    return [$wrap(1), $wrap('a')];
}

wrapBoth(fn (int $x): array => [$x]); // PHPStan error: only works for int`,
        explanation: "With `@template T` on the function, `\\Closure(T, T): int` ties the callback to the other parameters, so PHPStan can infer that `sortWith` works with any homogeneous list without losing the element type. `\\Closure<T>(T): list<T>` declares a new `T` for the closure itself; PHPStan reports the last line since 2.4.0. Don't combine both: `Closure<T>` on a function that already has `@template T` shadows it, and PHPStan reports `callable.shadowTemplate`."
      }
    ]
  },
  {
    id: 'generics',
    title: '7. Generics',
    content: (
      <>
        <P>Static typing for dynamic collections.</P>
        <SubHeader>Key Annotations</SubHeader>
        <List items={[
          <><Code>@template T</Code>: Declares a generic placeholder.</>,
          <><Code>@template T of Foo</Code>: Constrains T to a subtype of <Code>Foo</Code>.</>,
          <><Code>@template T = string</Code>: Declares T with a <Strong>default</Strong> — callers don't have to specify it explicitly.</>,
          <><Code>@template T of Foo = Bar</Code>: Combines a bound with a default.</>,
          <><Code>@extends Collection&lt;T&gt;</Code>: Specifies generic type when extending.</>,
          <><Code>@implements Repository&lt;T&gt;</Code>: Specifies concrete type for interfaces.</>,
          <><Code>@use AttributeTrait&lt;T&gt;</Code>: Specifies concrete type when using a generic trait. It belongs above the <Code>use</Code> statement inside the class, not above the class.</>
        ]} />
        <SubHeader>Utility Types for Generics</SubHeader>
        <List items={[
          <><Code>template-type&lt;TBox, Box, 'T'&gt;</Code>: Extracts the type argument that the object type <Code>TBox</Code> has for the template <Code>T</Code> of the generic class <Code>Box</Code>.</>,
          <><Code>new&lt;self::TYPES[K]&gt;</Code>: Creates an object type from a <Code>class-string</Code> type (useful in return types).</>
        ]} />
        <SubHeader>Advanced: Call-Site & Declaration-Site Variance</SubHeader>
        <P>
          PHP lacks native covariant generics. PHPStan supports two approaches:
        </P>
        <List items={[
          <><Strong>Call-site</Strong>: annotate the use-site with <Code>covariant</Code> or <Code>contravariant</Code> keywords inside angle brackets, e.g. <Code>Collection&lt;covariant Animal&gt;</Code>.</>,
          <><Strong>Declaration-site</Strong>: annotate the template variable itself with <Code>@template-covariant T</Code> (or <Code>@template-contravariant T</Code> for the contravariant counterpart, though it is rarely needed in practice).</>,
          <><Strong>Star projection</Strong>: <Code>Collection&lt;*&gt;</Code> means any type argument — both reads and writes are restricted.</>
        ]} />
      </>
    ),
    codeBlocks: [
      {
        language: 'php',
        label: 'Generic Collection',
        setup: `class User {
    public function __construct(public string $email) {}
}`,
        code: `/**
 * @template T
 */
class Collection {
    /** @var list<T> */
    protected array $items = [];

    /** @param T $item */
    public function add($item): void {
        $this->items[] = $item;
    }
}

/**
 * @extends Collection<User>
 */
class UserCollection extends Collection {
    public function findByEmail(string $email): ?User {
        foreach ($this->items as $item) {
            // $item is guaranteed to be User here
            if ($item->email === $email) return $item;
        }
        return null;
    }
}`,
        explanation: "`@template T` brings generics to PHP. We use `/** @var list<T> */` to define the property type dynamically. When you extend `Collection<User>`, PHPStan replaces `T` with `User`, meaning `$items` is now understood as `list<User>` and `add($item)` strictly accepts `User` objects."
      },
      {
        language: 'php',
        label: 'Interface Implementation',
        setup: `class User {}

/** @template T */
interface Repository {
    /** @return T|null */
    public function find(int $id): mixed;
}`,
        code: `/**
 * @implements Repository<User>
 */
class UserRepository implements Repository {
    /** @param array<int, User> $users */
    public function __construct(private array $users) {}

    public function find(int $id): ?User {
        return $this->users[$id] ?? null;
    }
}`,
        explanation: "When implementing a generic interface, you must define the concrete type for `T`. `@implements Repository<User>` tells PHPStan that for this specific class, the generic `T` is always `User`, enforcing strict types for methods like `find` that use that generic."
      },
      {
        language: 'php',
        label: 'Call-Site Variance',
        setup: `class Animal {}
class Dog extends Animal {}
class Cat extends Animal {}

/** @template T */
class Collection {
    /** @var list<T> */
    private array $items = [];

    /** @param T $item */
    public function add(mixed $item): void {
        $this->items[] = $item;
    }

    /** @return T|null */
    public function get(int $index): mixed {
        return $this->items[$index] ?? null;
    }

    public function count(): int {
        return count($this->items);
    }
}`,
        code: `/** @param Collection<covariant Animal> $animals */
function treat(Collection $animals): void {
    // Safe: We can read Animals from it
    $animal = $animals->get(0);

    // We cannot ADD to it, because it might be a Collection<Dog>
    $animals->add(new Cat()); // ❌ PHPStan error
}

/** @param Collection<contravariant Dog> $sink */
function collectDogs(Collection $sink): void {
    // We can safely add Dogs; we just can't read specific sub-types back
    $sink->add(new Dog());
}

/** @param Collection<*> $any */
function countAny(Collection $any): int {
    // Star projection: we don't care about the type; read & write restricted
    return $any->count();
}`,
        explanation: "PHPStan uses the keywords `covariant` (read-only position) and `contravariant` (write-only position) at call sites. `Collection<covariant Animal>` allows passing a `Collection<Dog>` because Dogs are Animals and we only read from it. `Collection<*>` (star projection) accepts any type argument but restricts both reading and writing the typed elements."
      },
      {
        language: 'php',
        label: 'Declaration-Site Covariance (@template-covariant)',
        setup: `class Animal {
    public function eat(): void {
        echo 'munch';
    }
}
class Dog extends Animal {}

/** @implements ReadonlyCollection<Dog> */
class DogCollection implements ReadonlyCollection {
    public function get(int $index): Dog {
        return new Dog();
    }

    public function count(): int {
        return 1;
    }
}`,
        code: `/**
 * @template-covariant T
 */
interface ReadonlyCollection
{
    /** @return T */
    public function get(int $index): mixed;

    public function count(): int;
}

/**
 * @param ReadonlyCollection<Animal> $animals
 */
function feed(ReadonlyCollection $animals): void {
    foreach (range(0, $animals->count() - 1) as $i) {
        $animals->get($i)->eat(); // $animals->get() returns Animal
    }
}

// Works! ReadonlyCollection<Dog> is a subtype of ReadonlyCollection<Animal>
// because T is covariant (only appears in output positions)
$dogs = new DogCollection(); // implements ReadonlyCollection<Dog>
feed($dogs); // OK`,
        explanation: "`@template-covariant T` means `T` only appears in output (return) positions. This makes `ReadonlyCollection<Dog>` a subtype of `ReadonlyCollection<Animal>`, so you can pass a `DogCollection` wherever an `AnimalCollection` is expected — without needing call-site annotations."
      },
      {
        language: 'php',
        label: 'Template Defaults (@template T = string)',
        setup: `class User {}`,
        code: `/**
 * @template TKey of array-key = string
 * @template TValue = mixed
 */
class Registry
{
    /** @var array<TKey, TValue> */
    private array $items = [];

    /**
     * @param TKey   $key
     * @param TValue $value
     */
    public function set(int|string $key, mixed $value): void
    {
        $this->items[$key] = $value;
    }

    /** @return array<TKey, TValue> */
    public function all(): array
    {
        return $this->items;
    }
}

// Both TKey and TValue use defaults → Registry<string, mixed>
$r1 = new Registry();

// Explicitly specify both → Registry<int, User>
/** @var Registry<int, User> $r2 */
$r2 = new Registry();`,
        explanation: "Template defaults (`@template T = string`) mean callers don't have to specify type arguments explicitly when the default is correct. This is especially useful for library code that wants sensible defaults while still allowing full specialization. A default can be combined with a bound: `TKey` is used as an array key, so it needs `of array-key`."
      },
      {
        language: 'php',
        label: 'Utility Types (template-type & new)',
        code: `/** @template T */
final class Box {
    /** @param T $value */
    public function __construct(public readonly mixed $value) {}
}

/**
 * @template TBox of Box<mixed>
 * @param TBox $box
 * @return template-type<TBox, Box, 'T'>
 */
function unwrap(Box $box): mixed {
    return $box->value;
}

final class Factory {
    private const TYPES = [
        'date' => DateTimeImmutable::class,
        'list' => ArrayObject::class,
    ];

    /**
     * @template K of key-of<self::TYPES>
     * @param K $name
     * @return new<self::TYPES[K]>
     */
    public static function make(string $name): object {
        $class = self::TYPES[$name];
        return new $class();
    }
}

\\PHPStan\\dumpType(unwrap(new Box(42))); // int
\\PHPStan\\dumpType(Factory::make('date')); // DateTimeImmutable`,
        explanation: "`template-type<TBox, Box, 'T'>` reads a type argument from an object type: the object, the generic class, and the quoted name of its template. `new<...>` turns a class-string type into the type of the created object. Together with a constant map and `self::TYPES[K]`, a factory returns the exact class for each name."
      }
    ],
    quiz: {
      question: "What tag allows a function to accept any type but return that SAME type?",
      options: [
        { text: "@var T", isCorrect: false, explanation: "Describes a variable, doesn't define a template." },
        { text: "@template T", isCorrect: true, explanation: "Defines a generic type variable T that correlates input and output." },
        { text: "@return mixed", isCorrect: false, explanation: "Loses type information." }
      ]
    }
  },
  {
    id: 'enums',
    title: '8. Constants & Enums',
    content: (
      <>
        <P>Avoid magic strings. Use literal types or constants.</P>
        <SubHeader>Techniques</SubHeader>
        <List items={[
          <><Strong>Complex Unions</Strong>: <Code>'asc'|'desc'|null</Code></>,
          <><Strong>Ranges</Strong>: <Code>int&lt;0, 100&gt;</Code></>,
          <><Strong>Wildcards</Strong>: <Code>Status::CONST_*</Code></>,
          <><Strong>Native Enums</Strong>: PHP 8.1+</>,
          <><Strong>Array Constraints</Strong>: <Code>key-of</Code> / <Code>value-of</Code></>
        ]} />
        <SubHeader>Wildcards & Exhaustiveness</SubHeader>
         <P>
          <Strong>Wildcards:</Strong> <Code>CONST_*</Code> matching is <Strong>case-sensitive</Strong>. Wildcards are more flexible than many developers expect — all of the following patterns are supported:
        </P>
        <List items={[
          <><Code>Foo::ADMIN_*</Code> — prefix match (starts with <Code>ADMIN_</Code>)</>,
          <><Code>Foo::*_SUFFIX</Code> or <Code>self::*BAR</Code> — suffix match (ends with pattern)</>,
          <><Code>Foo::FOO_*BAR</Code> — prefix <em>and</em> suffix match simultaneously</>,
          <><Code>Foo::*FOO*</Code> — substring match (contains <Code>FOO</Code> anywhere)</>,
          <><Code>Foo::*</Code> — all constants on a class</>
        ]} />
        <P>
          <Strong>Exhaustiveness:</Strong> When using literal types like <Code>'a'|'b'</Code>, PHPStan can enforce that you handle every possible case in a <Code>match</Code> expression.
        </P>
      </>
    ),
    codeBlocks: [
      {
        language: 'php',
        label: 'Complex Value Unions',
        code: `/**
 * @param 'auto'|int<0, 100>|null $width
 */
function setWidth(string|int|null $width): void {
    // Accepts "auto", null, or an integer between 0 and 100.
    // Rejects "100%" (string), -1, or 101.
}`,
        explanation: "Union types aren't limited to just strings or just classes. You can mix literals (`'auto'`), numeric ranges (`int<0, 100>`), and `null`. This precise definition replaces vague types like `mixed` or `string|int`."
      },
      {
        language: 'php',
        label: 'Literal Exhaustiveness',
        code: `/** @param 'open'|'closed' $state */
function getLabel(string $state): string {
    // ✅ PHPStan forces you to handle 'open' AND 'closed'
    return match($state) {
        'open' => 'Active',
        'closed' => 'Done',
        // If you miss a case, PHPStan errors!
    };
}`,
        explanation: "This is one of the most powerful features of literal types. Because PHPStan knows `$state` can ONLY be 'open' or 'closed', it will error if your `match` expression doesn't handle all possibilities. This makes adding new states refactor-safe."
      },
      {
        language: 'php',
        label: 'Native Enums',
        code: `enum UserStatus: string {
    case ACTIVE = 'active';
    case BANNED = 'banned';
}

function setStatus(UserStatus $status): void {}

setStatus(UserStatus::ACTIVE); // OK
setStatus('active'); // ERROR`,
        explanation: "PHP 8.1 Enums are the gold standard for fixed sets of values. They provide runtime type safety that string literals or constants can't match perfectly. Always prefer native Enums for new code over PHPDoc literals."
      },
      {
        language: 'php',
        label: 'Array Keys (key-of)',
        code: `const ROLES = ['admin' => 1, 'editor' => 2];

/**
 * @param key-of<ROLES> $role
 */
function assignRole(string $role): void {}

assignRole('admin'); // OK
assignRole('guest'); // PHPStan error`,
        explanation: "`key-of<ROLES>` tells PHPStan that `$role` must strictly be one of the keys defined in the `ROLES` constant array. If you add a new role to the array, the valid types are automatically updated. For a class constant write `key-of<AccessLevel::ROLES>`, or `key-of<self::ROLES>` inside that class. A global constant only works if its name is upper case and no class has the same name."
      },
      {
        language: 'php',
        label: 'Constant Wildcards (All Patterns)',
        code: `class Permissions {
    public const READ        = 'read';
    public const WRITE       = 'write';
    public const ADMIN_READ  = 'admin_read';
    public const ADMIN_WRITE = 'admin_write';
    public const READ_AUDIT  = 'read_audit';
    public const LOG_WRITE   = 'log_write';
}

/** @param Permissions::* $p — all constants */
function checkAny(string $p): void {}

/** @param Permissions::ADMIN_* $p — prefix match */
function checkAdmin(string $p): void {}

/** @param Permissions::*_WRITE $p — suffix match */
function checkWrite(string $p): void {}

/** @param Permissions::ADMIN_*WRITE $p — prefix + suffix */
function checkAdminWrite(string $p): void {}

/** @param Permissions::*READ* $p — substring match */
function checkRead(string $p): void {}

checkAdmin(Permissions::ADMIN_READ);  // OK
checkAdmin(Permissions::READ);        // PHPStan error
checkWrite(Permissions::ADMIN_WRITE); // OK
checkWrite(Permissions::READ);        // PHPStan error
checkAdminWrite(Permissions::ADMIN_WRITE); // OK
checkAdminWrite(Permissions::ADMIN_READ);  // PHPStan error`,
        explanation: "Wildcards in constant patterns are far more powerful than just prefix matching. You can match by suffix (`*_WRITE`), by both prefix and suffix simultaneously (`ADMIN_*WRITE`), or by substring (`*READ*`). All matching is case-sensitive."
      }
    ]
  },
  {
    id: 'conditional',
    title: '9. Conditional Types',
    content: (
      <>
        <P>Sometimes types depend on values. PHPStan allows conditional return types.</P>
        <P><Strong>Syntax</Strong>: <Code>@return (condition ? T1 : T2)</Code></P>
        <P>It also supports assertions:</P>
        <List items={[
          <><Code>@phpstan-assert T $var</Code>: Assert $var is type T after call</>,
          <><Code>@phpstan-assert-if-true T $var</Code>: If method returns true, <Code>$var</Code> is type <Code>T</Code>.</>,
          <><Code>@phpstan-assert-if-false T $var</Code>: If method returns false, <Code>$var</Code> is type <Code>T</Code>.</>,
          <><Code>@phpstan-assert !null $var</Code>: Negation: <Code>$var</Code> is anything but <Code>null</Code>.</>,
          <><Code>@phpstan-assert-if-true !null $this-&gt;getName()</Code>: Asserts what a getter of the same object returns.</>
        ]} />
        <SubHeader>Real-World Limitations</SubHeader>
        <P>
          <Strong>Performance & Nesting:</Strong> While powerful, conditional types on a template like <Code>(T is int ? string : int)</Code> roughly double in cost with each nested level. Two or three levels are fine, but from about 15 levels you notice it in the analysis time.
        </P>
        <P>
          <Strong>The False Branch:</Strong> <Code>@phpstan-assert-if-true T $var</Code> also narrows the <Code>false</Code> branch, to everything but <Code>T</Code>. If your method can return <Code>false</Code> for another reason, write <Code>=T</Code>: then only the <Code>true</Code> branch is narrowed.
        </P>
        <P>
          <Strong>Several Tags:</Strong> Several <Code>@phpstan-assert-if-true</Code> tags above one method say that all of them hold when it returns <Code>true</Code>. Since PHPStan 2.4.0, <Code>false</Code> only means that at least one of them does not hold: if the tags are about different expressions, the <Code>false</Code> branch is not narrowed.
        </P>
        <P>
          <Strong>Property Hooks:</Strong> Since PHPStan 2.4.0, the same tags work for properties with a <Code>get</Code> hook (PHP 8.4). Write them above <Code>get</Code>, not above the property.
        </P>
        <SubHeader>Bottom Type: never</SubHeader>
        <P>
          <Code>never</Code> (and its aliases <Code>noreturn</Code>, <Code>never-return</Code>, <Code>never-returns</Code>, <Code>no-return</Code>) is the bottom type — it means a function <Strong>never returns normally</Strong>. Use it when a function always throws or always exits. PHPStan uses this to eliminate dead code after the call.
        </P>
      </>
    ),
    codeBlocks: [
      {
        language: 'php',
        label: 'Conditional Return',
        code: `/**
 * @return ($asJson is true ? string : array<string, int>)
 */
function getData(bool $asJson): string|array {
    $data = ['visits' => 42];
    return $asJson ? json_encode($data, JSON_THROW_ON_ERROR) : $data;
}`,
        explanation: "This advanced type models PHP's dynamic behavior safely. It tells the analyzer: 'If the input $asJson is strictly true, the output is definitely a string. If false, it's an array.' This removes ambiguity and the need for repetitive `is_string()` checks after the call."
      },
      {
        language: 'php',
        label: 'Conditional Generics (Dependent Types)',
        code: `/**
 * @template T of int|string
 * @param T $input
 * @return (T is int ? string : int)
 */
function invertType(int|string $input): string|int {
    return is_int($input) ? (string)$input : (int)$input;
}

$val1 = invertType(42); // inferred as string
$val2 = invertType('123'); // inferred as int`,
        explanation: "This is a 'dependent type' where the return type morphs based on the specific type of the generic input. It effectively maps input types to output types at the static analysis level."
      },
      {
        language: 'php',
        label: 'Type Assertion (If-True)',
        code: `final class User {
    public function __construct(public ?string $email) {}

    /**
     * @phpstan-assert-if-true =non-empty-string $email
     */
    public static function isValidEmail(?string $email): bool {
        return is_string($email) && $email !== '' && str_contains($email, '@');
    }

    /**
     * Checks whether this user has a non-empty, simply valid email.
     *
     * @phpstan-assert-if-true =non-empty-string $this->email
     */
    public function hasMail(): bool {
        return self::isValidEmail($this->email);
    }
}

function sendNewsletter(User $user): void {
    if ($user->hasMail()) {
        \\PHPStan\\dumpType($user->email); // non-empty-string
    } else {
        \\PHPStan\\dumpType($user->email); // string|null
    }
}`,
        explanation: "These assertions allow you to teach PHPStan about your custom validation logic. When `isValidEmail` returns true, the passed string is guaranteed to be a `non-empty-string`, automatically narrowing the type in the calling code. A method without parameters can assert on the state of the current object with `$this->email`. The `=` matters: `'abc'` is a non-empty string, but not a valid email. Without `=`, PHPStan would conclude from `false` that the string is empty, and report a check of a `non-empty-string` as always true."
      },
      {
        language: 'php',
        label: 'Negative Assertion (If-False)',
        code: `/**
 * @phpstan-assert-if-false int<min, 0> $score
 */
function isPositive(int $score): bool {
    return $score > 0;
}

$val = random_int(-10, 10);
if (!isPositive($val)) {
    \\PHPStan\\dumpType($val); // int<-10, 0>
}`,
        explanation: "This assertion tells PHPStan that if the function returns `false`, the `$score` variable is guaranteed to be zero or negative. This is incredibly useful for narrowing types in `else` blocks or after early returns."
      },
      {
        language: 'php',
        label: 'Blind Spot: The False Branch',
        setup: `final class Admin {
    public function __construct(public bool $active) {}
}`,
        code: `final class User {
    public function __construct(public ?Admin $admin) {}

    /** @phpstan-assert-if-true Admin $this->admin */
    public function isAdmin(): bool {
        return $this->admin !== null && $this->admin->active;
    }

    /** @phpstan-assert-if-true =Admin $this->admin */
    public function isActiveAdmin(): bool {
        return $this->admin !== null && $this->admin->active;
    }
}

function check(User $user): void {
    if (!$user->isAdmin()) {
        // ⚠️ Wrong: it can also be an inactive Admin
        \\PHPStan\\dumpType($user->admin); // null
    }

    if (!$user->isActiveAdmin()) {
        \\PHPStan\\dumpType($user->admin); // Admin|null
    }
}`,
        explanation: "Both methods return `false` for an inactive admin. Without `=`, PHPStan takes `false` as proof that `$this->admin` is not an `Admin` and narrows it to `null`. With `=Admin`, only the `true` branch is narrowed. Leave out `=` only if `false` really means the opposite of your assertion."
      },
      {
        language: 'php',
        label: 'Blind Spot: Forgotten Narrowing',
        code: `final class User {
    public ?string $name = null;

    /** @phpstan-assert-if-true !null $this->name */
    public function hasName(): bool {
        return $this->name !== null;
    }

    public function reset(): void {
        $this->name = null;
    }
}

function greet(User $user): void {
    if ($user->hasName()) {
        \\PHPStan\\dumpType($user->name); // string
        $user->reset();
        \\PHPStan\\dumpType($user->name); // string|null
    }
}`,
        explanation: "A method that returns `void` is called for its side effects, so PHPStan forgets what it knew about the properties of the object. Use the narrowed value before such a call, or copy it to a local variable first."
      },
      {
        language: 'php',
        label: 'Assertions on Property Hooks (PHP 8.4)',
        code: `final class Article {
    public ?string $sponsor = null;

    public bool $sponsored {
        /** @phpstan-assert-if-true !null $this->sponsor */
        get => $this->sponsor !== null;
    }
}

function showSponsor(Article $article): void {
    if ($article->sponsored) {
        \\PHPStan\\dumpType($article->sponsor); // string
    }
}`,
        explanation: "Reading `$article->sponsored` runs the `get` hook, so PHPStan treats it like a method call and narrows `$article->sponsor`. The tag has to be above `get`: PHPStan reports it as `assert.property` above the property and as `assert.setHook` above a `set` hook."
      },
      {
        language: 'php',
        label: 'never / noreturn — Bottom Type',
        code: `/**
 * @return never
 */
function abort(string $message): never {
    throw new \\RuntimeException($message);
}

/**
 * @param scalar|null $value
 * @return ($value is not null ? string : never)
 */
function stringify(mixed $value): string {
    if ($value === null) {
        abort('Value cannot be null'); // PHPStan knows execution stops here
    }
    return (string) $value;
}

$result = stringify('hello'); // inferred as string (never branch eliminated)`,
        explanation: "`@return never` (equivalent to `noreturn`, `never-return`, `never-returns`, `no-return`) tells PHPStan that execution never continues past this function — it always throws or exits. PHPStan uses this to eliminate dead code after the call and to narrow types in conditional return expressions like `($value is not null ? string : never)`."
      }
    ]
  },
  {
    id: 'reference',
    title: '10. Pass-by-Reference',
    content: (
      <>
        <P>Stop guessing what happens to that <Code>&$var</Code>.</P>
        <P>Use <Code>@param-out T $var</Code> to explicitly document the final type of a referenced variable after a function call.</P>
        <SubHeader>Real-World Blind Spot</SubHeader>
        <P>
          <Strong>Early Returns:</Strong> PHPStan checks <Code>@param-out</Code> at the end of the function and reports a parameter that is never assigned (<Code>paramOut.type</Code>). An early <Code>return</Code> before the assignment is not reported, so the variable can still hold its old value.
        </P>
      </>
    ),
    codeBlocks: [
      {
        language: 'php',
        label: 'Param Out',
        code: `/**
 * @param-out int $parsed
 */
function parse(string $in, mixed &$parsed): void {
    $parsed = (int)$in;
}`,
        explanation: "Normally, variables passed by reference lose their specific type information after the function call. `@param-out` fixes this by telling PHPStan exactly what type the variable holds *after* the function has modified it."
      },
      {
        language: 'php',
        label: 'Error Collection Pattern',
        code: `/**
 * @param array<string, mixed> $input
 * @param list<string>         $errors
 * @param-out list<string>     $errors
 */
function validate(array $input, array &$errors): bool {
    $errors = [];
    if (!isset($input['id'])) {
        $errors[] = 'Missing ID';
    }
    return empty($errors);
}`,
        explanation: "This is a classic pattern in legacy code: checking validity and populating an error array by reference. Using `@param-out list<string> $errors` ensures that after this function runs, PHPStan treats `$errors` as a specific list of strings, not just a generic array, enabling safer iteration later."
      }
    ]
  },
  {
    id: 'suppression',
    title: '11. False Positive Suppression',
    content: (
      <>
        <P>Sometimes static analysis is wrong. Suppress surgically.</P>
        <List items={[
          <><Code>@phpstan-ignore-next-line</Code>: Use sparingly.</>,
          <><Code>@phpstan-ignore-line</Code>: Inline on same line.</>,
          <><Code>@phpstan-ignore error.identifier (reason)</Code>: Preferred. Ignores only the named error identifier. The reason is optional.</>
        ]} />
        <SubHeader>From Blanket Ignores to Identifiers</SubHeader>
        <P>
          Does your project still use <Code>@phpstan-ignore-line</Code> and <Code>@phpstan-ignore-next-line</Code>? PHPStan can convert them for you (since PHPStan 2.3.5):
        </P>
        <List items={[
          <><Strong>Clean up</Strong>: Run <Code>phpstan analyse --fix</Code>. It removes all ignores and baseline entries that no longer match an error.</>,
          <><Strong>Convert</Strong>: Set <Code>reportIgnoresWithoutComments: true</Code> in your <Code>phpstan.neon</Code> and run <Code>--fix</Code> again. It replaces the blanket tags with <Code>@phpstan-ignore</Code> and the identifiers of the reported errors.</>,
          <><Strong>Explain</Strong>: Add the reason in parentheses to each converted ignore. Without it, the next run reports <Code>ignore.noComment</Code>. Text that was already behind the old tag becomes the reason.</>
        ]} />
        <P>
          <Code>--fix</Code> also applies every other fix that PHPStan offers, so commit your work first and review the diff. With <Code>--fix-ignored</Code>, PHPStan fixes the ignored errors themselves, as far as it has a fix for them.
        </P>
        <SubHeader>The Baseline Workflow</SubHeader>
        <P>
          Instead of ignoring errors one by one in legacy projects, use the Baseline.
        </P>
        <List items={[
          <><Strong>Generate</Strong>: Run <Code>phpstan analyse --generate-baseline</Code>.</>,
          <><Strong>Include</Strong>: Add <Code>phpstan-baseline.neon</Code> to the <Code>includes</Code> of your <Code>phpstan.neon</Code>. Without this step, the next run reports every error again.</>,
          <><Strong>Commit</Strong>: Commit the <Code>phpstan-baseline.neon</Code> file to git.</>,
          <><Strong>Shrink</Strong>: As you refactor, PHPStan reports baseline entries that no longer match. Remove them with <Code>phpstan analyse --fix</Code> (since PHPStan 2.3.5) or by hand. PHPStan 2.0+ adds error IDs to baselines for granular management.</>
        ]} />
      </>
    ),
    codeBlocks: [
      {
        language: 'php',
        label: 'Surgical Suppression',
        code: `function legacy(string $value): void {
    // @phpstan-ignore function.alreadyNarrowedType (intentional guard for legacy flow)
    if (is_string($value)) {
        echo $value;
    }
}`,
        explanation: "Instead of ignoring every problem on the line, `@phpstan-ignore function.alreadyNarrowedType` targets one known identifier. That keeps the suppression narrow and lets PHPStan continue reporting unrelated issues nearby."
      },
      {
        language: 'yaml',
        label: 'Global Config (phpstan.neon)',
        code: `includes:
    - phpstan-baseline.neon

parameters:
    # Every @phpstan-ignore needs a reason (since PHPStan 2.1.41)
    reportIgnoresWithoutComments: true

    ignoreErrors:
        # ❌ Too broad - dangerous!
        - '#Call to an undefined method#'

        # ✅ Scoped & Specific - safe
        -
            message: '#Access to an undefined property#'
            identifier: property.notFound
            path: src/Legacy/*

        # ✅ Exact message, no regex to escape (since PHPStan 2.1.24)
        -
            rawMessage: 'Call to an undefined method Foo::doFoo().'
            path: src/Legacy/*`,
        explanation: "When you can't use inline annotations (e.g., inside vendor code or widespread legacy issues), use `phpstan.neon`. Always scope your ignores by `identifier`, `message`, or `rawMessage` AND by `path` to prevent suppressing legitimate new errors in modern code."
      }
    ]
  },
  {
    id: 'best-practices',
    title: '12. Contracts & Organization',
    content: (
      <>
        <P>Make your types honest. Define strict contracts.</P>
        <List items={[
          <><Strong>Native Types First</Strong>: Don't duplicate native types in docblocks unless refining them.</>,
          <><Strong>Precise Arrays</Strong>: Use <Code>array{'{'}...{'}'}</Code> shapes or DTOs, not <Code>array</Code>.</>,
          <><Strong>Exceptions</Strong>: Use <Code>@throws</Code> to document which exceptions a function throws. PHPStan uses it to analyse <Code>try</Code>/<Code>catch</Code>, but does not force callers to handle them unless you turn that on (see below).</>,
          <><Strong>Purity</Strong>: Mark functions that can return something else on the next call with <Code>@phpstan-impure</Code>. PHPStan does not expect that by default.</>
        ]} />
        <SubHeader>Remembered Return Values</SubHeader>
        <P>
          By default, PHPStan considers every function that returns a value to be pure: a second call in the same scope has the same narrowed type as the first one. That is wrong for random numbers, the time, or a database, so mark these functions with <Code>@phpstan-impure</Code>. The opposite is <Code>@phpstan-pure</Code>: PHPStan then checks that the function has no side effects (no I/O, no global writes).
        </P>
        <SubHeader>Type Organization</SubHeader>
        <P>
          Clean up messy signatures with <Code>@phpstan-type</Code> and share them with <Code>@phpstan-import-type</Code>. For the whole project, define aliases under <Code>typeAliases</Code> in your <Code>phpstan.neon</Code>. Since PHPStan 2.4.0, aliases can do more:
        </P>
        <List items={[
          <><Strong>Recursive</Strong>: <Code>Json</Code> can be <Code>scalar|null|array&lt;Json&gt;</Code>. The alias has to be inside an array, an iterable, a generic object, a shape, or a callable: a plain union like <Code>int|IntOrSelf</Code> is still rejected.</>,
          <><Strong>Generic</Strong>: <Code>Page&lt;TItem, TMeta = null&gt;</Code> takes type arguments. Bounds and defaults work like in <Code>@template</Code>.</>,
          <><Strong>Above functions</Strong>: Both tags also work above a function. Such an alias is only visible in this function.</>
        ]} />
        <SubHeader>Beyond PHPDoc</SubHeader>
        <P>
          Two settings make PHPStan find more without any change to your types:
        </P>
        <List items={[
          <><Code>projectType: closed</Code>: For applications, where every subclass is in the analysed paths. PHPStan then also reports return types, <Code>@param-out</Code> types, and <Code>@throws</Code> types that are too wide in methods that can be overridden. Keep the default <Code>open</Code> for a library. The setting needs PHPStan 2.4.0, older versions stop with a configuration error.</>,
          <><Strong>Bleeding edge</Strong>: Shows you what the next major version will report. For example, array shapes become sealed (see “Array & List Pseudo-Types”), and a variable that is never read is reported as <Code>variable.unused</Code>. Start the name with an underscore, like <Code>$_name</Code>, if you want to keep such a variable.</>
        ]} />
      </>
    ),
    codeBlocks: [
      {
        language: 'php',
        label: 'Refactor to DTO',
        code: `// ❌ Complex Array Shape
/** @return array{user: array{id: int}, meta: array{active: bool}} */

// ✅ Named Type Alias (Can be imported!)
/** @phpstan-type UserData array{id: int, name: string} */

// ✅ Value Object / DTO (Best)
class UserDTO {
    public function __construct(public int $id, public string $name) {}
}`,
        explanation: "Complex array shapes are hard to read and maintain. Refactoring a massive `array{...}` definition into a dedicated Data Transfer Object (DTO) or using `@phpstan-type` aliases makes your code reusable and significantly cleaner. You can then use `/** @phpstan-import-type UserData from UserDTO */` in other files."
      },
      {
        language: 'php',
        label: 'Recursive & Generic Type Aliases',
        code: `/**
 * @phpstan-type Json scalar|null|array<Json>
 * @phpstan-type Page<TItem, TMeta = null> array{items: list<TItem>, meta: TMeta}
 */
final class Api {
    /** @param Json $data */
    public function send(mixed $data): void {
        echo json_encode($data, JSON_THROW_ON_ERROR);
    }

    /** @return Page<string> */
    public function getNames(): array {
        return ['items' => ['Alice'], 'meta' => null];
    }
}

$api = new Api();
$api->send(['user' => ['id' => 1, 'tags' => ['a', 'b']]]); // OK
$api->send(['user' => ['born' => new DateTime()]]); // PHPStan error: not Json

/**
 * @phpstan-type User array{id: int, name: string}
 * @phpstan-import-type Page from Api
 *
 * @param Page<User> $page
 */
function renderUsers(array $page): void {
    \\PHPStan\\dumpType($page['items']); // list<array{id: int, name: string}>
}`,
        explanation: "`Json` refers to itself, so PHPStan checks nested data of any depth instead of giving up with `mixed`. `Page<string>` and `Page<User>` share one shape, and `TMeta` falls back to its default `null`. The aliases above `renderUsers()` belong to this function only. All of this needs PHPStan 2.4.0."
      },
      {
        language: 'php',
        label: 'Exceptions & Purity',
        code: `/**
 * @phpstan-pure
 * @throws InvalidArgumentException
 */
function calculate(int $val): int {
    if ($val < 0) throw new InvalidArgumentException();
    return $val * 2;
}`,
        explanation: "`@throws` documents the exceptions of a function and makes the analysis of try/catch blocks precise. On its own it does not force callers to handle or redeclare them. `@phpstan-pure` says that the function has no side effects, and PHPStan checks it: an `echo` in the body would be reported."
      },
      {
        language: 'php',
        label: 'Remembered Return Values',
        code: `function countJobs(): int {
    return random_int(0, 5); // Think of a database query
}

/** @phpstan-impure */
function countOpenJobs(): int {
    return random_int(0, 5);
}

if (countJobs() === 0) {
    sleep(10);
    // ⚠️ Wrong: there can be new jobs by now
    \\PHPStan\\dumpType(countJobs()); // 0
}

if (countOpenJobs() === 0) {
    sleep(10);
    \\PHPStan\\dumpType(countOpenJobs()); // int
}`,
        explanation: "PHPStan remembers the first result of `countJobs()`, so a second check like `if (countJobs() > 0)` would be reported as always false. With `@phpstan-impure`, PHPStan forgets the result after each call. If you prefer it the other way around, set `rememberPossiblyImpureFunctionValues: false`: then PHPStan only remembers the results of functions that are marked as pure."
      },
      {
        language: 'yaml',
        label: 'Checked Exceptions (phpstan.neon)',
        code: `parameters:
    exceptions:
        check:
            missingCheckedExceptionInThrows: true`,
        explanation: "This opt-in setting turns `@throws` into a checked contract: every function that lets an exception through has to declare it, otherwise PHPStan reports `missingType.checkedException`."
      },
      {
        language: 'yaml',
        label: 'Beyond PHPDoc (phpstan.neon)',
        code: `includes:
    - phar://phpstan.phar/conf/bleedingEdge.neon

parameters:
    level: max
    projectType: closed # Not for libraries`,
        explanation: "Try both settings in a separate branch first, because they can report many new errors. What bleeding edge reports today is meant to become the default in the next major version of PHPStan."
      }
    ]
  },
  {
    id: 'cheatsheet',
    title: '13. Cheatsheet',
    content: (
      <>
        <P>
          Let’s wrap this beast up with a brutally clear cheatsheet of the most useful parts of PHPStan’s extended PHPDoc syntax—and how to actually use it in production. The complete lists are in the PHPStan docs: <Link href="https://phpstan.org/writing-php-code/phpdoc-types">PHPDoc Types</Link> and <Link href="https://phpstan.org/writing-php-code/phpdocs-basics">PHPDocs Basics</Link>.
        </P>

        <SubHeader>Scalar & Refined Pseudo-Types</SubHeader>
        <List items={[
          <><Code>non-empty-string</Code>: String that's never <Code>''</Code></>,
          <><Code>non-falsy-string</Code> / <Code>truthy-string</Code>: Truthy string (excludes <Code>''</Code> and <Code>'0'</Code>)</>,
          <><Code>numeric-string</Code>: String that parses to number ("123", "1.5")</>,
          <><Code>literal-string</Code>: String known at compile time</>,
          <><Code>lowercase-string</Code> / <Code>non-empty-lowercase-string</Code>: Lowercase-constrained strings</>,
          <><Code>uppercase-string</Code> / <Code>non-empty-uppercase-string</Code>: Uppercase-constrained strings</>,
          <><Code>decimal-int-string</Code>: String PHP converts to integer array key (since PHPStan 2.2.0)</>,
          <><Code>non-decimal-int-string</Code>: String that stays a string array key (since PHPStan 2.2.0)</>,
          <><Code>positive-int</Code>: Integer {'>'} 0</>,
          <><Code>negative-int</Code>: Integer {'<'} 0</>,
          <><Code>non-negative-int</Code>: Integer {'>='} 0</>,
          <><Code>non-positive-int</Code>: Integer {'<='} 0</>,
          <><Code>non-zero-int</Code>: Any integer except 0</>,
          <><Code>int&lt;0, 100&gt;</Code>: Integer within explicit bounds</>,
          <><Code>int&lt;min, 100&gt;</Code> / <Code>int&lt;50, max&gt;</Code>: One-sided integer bounds</>,
          <><Code>int-mask&lt;1, 2, 4&gt;</Code>: Bitmask from listed integers (includes 0)</>,
          <><Code>int-mask-of&lt;Flags::*&gt;</Code>: Bitmask from wildcard constants</>,
          <><Code>positive-float</Code> / <Code>negative-float</Code>: Float {'>'} 0 / {'<'} 0 (since PHPStan 2.3.6)</>,
          <><Code>non-negative-float</Code> / <Code>non-positive-float</Code>: Float {'>='} 0 / {'<='} 0 (since PHPStan 2.3.6)</>,
          <><Code>float&lt;0.0, 1.0&gt;</Code>: Float within inclusive bounds, also with <Code>min</Code> or <Code>max</Code> (since PHPStan 2.3.6)</>,
          <><Code>finite-float</Code>: Any float except <Code>INF</Code>, <Code>-INF</Code> and <Code>NAN</Code> (since PHPStan 2.3.6)</>,
          <><Code>numeric</Code>: <Code>int</Code>, <Code>float</Code>, or <Code>numeric-string</Code></>,
          <><Code>scalar</Code>: <Code>int</Code>, <Code>float</Code>, <Code>string</Code>, or <Code>bool</Code></>,
          <><Code>empty-scalar</Code> / <Code>non-empty-scalar</Code>: Falsy / truthy scalar</>,
          <><Code>non-empty-mixed</Code>: Any truthy value</>,
          <><Code>class-string&lt;T&gt;</Code>: Fully qualified class name (subtype of T)</>,
          <><Code>interface-string&lt;T&gt;</Code> / <Code>trait-string</Code>: Aliases of <Code>class-string</Code>; not checked to be an interface or trait</>,
          <><Code>enum-string&lt;T&gt;</Code>: String is a PHP 8.1+ enum class name</>,
          <><Code>callable-string</Code>: String PHP considers a valid callable</>,
          <><Code>never</Code> / <Code>noreturn</Code>: Function always throws or exits (bottom type)</>
        ]} />

        <SubHeader>Array & List Types</SubHeader>
        <List items={[
          <><Code>list&lt;T&gt;</Code>: 0-based sequential array</>,
          <><Code>non-empty-list&lt;T&gt;</Code>: list&lt;T&gt; with at least one element</>,
          <><Code>array&lt;K, V&gt;</Code>: Associative array</>,
          <><Code>non-empty-array&lt;K, V&gt;</Code>: Associative array with at least one element</>,
          <><Code>array{'{'}key: T{'}'}</Code>: Structured array with required keys</>,
          <><Code>array{'{'}key?: T{'}'}</Code>: Structured array with optional keys</>,
          <><Code>array{'{'}key: T, ...{'}'}</Code>: Listed keys plus any others (since PHPStan 2.2)</>,
          <><Code>array{'{'}key: T, ...&lt;K, V&gt;{'}'}</Code>: Listed keys plus others of type <Code>K =&gt; V</Code> (since PHPStan 2.2)</>,
          <><Code>list{'{'}int, string{'}'}</Code>: Tuple, a list with one type per position</>,
          <><Code>list{'{'}int, string, ...&lt;int&gt;{'}'}</Code>: Tuple with more values of one type at the end (since PHPStan 2.2)</>,
          <><Code>array{'{'}a: T, ...{'}'}&array{'{'}b: U, ...{'}'}</Code>: Both shapes combined (since PHPStan 2.2)</>,
          <><Code>iterable&lt;K, V&gt;</Code>: Array or <Code>Traversable</Code></>,
          <><Code>array-key</Code>: <Code>int|string</Code></>,
          <><Code>MyArray['key']</Code>: Offset access — type of key <Code>'key'</Code> in an alias</>,
          <><Code>T[K]</Code>: Generic offset access — type of key <Code>K</Code> in type <Code>T</Code></>,
          <><Code>array&lt;K of key-of&lt;Config&gt;, Config[K]&gt;</Code>: The value type depends on the key (since PHPStan 2.4.0)</>,
          <><Code>class-string-map&lt;T of Foo, T&gt;</Code>: Class names mapped to an instance of that class (since PHPStan 2.4.0)</>
        ]} />

        <SubHeader>Object Shape Types</SubHeader>
        <List items={[
          <><Code>object{'{'}foo: int, bar: string{'}'}</Code>: Object with required properties</>,
          <><Code>object{'{'}foo: int, bar?: string{'}'}</Code>: Object with optional property</>,
          <><Code>object{'{'}foo: int{'}'}&stdClass</Code>: Writable object shape (intersected with class)</>,
          <><Code>list&lt;object{'{'}id: int{'}'}&stdClass&gt;</Code>: List of object shapes</>
        ]} />

        <SubHeader>Object, Class & Callable Types</SubHeader>
        <List items={[
          <><Code>object</Code>: Any object</>,
          <><Code>self</Code>: Current class (not child)</>,
          <><Code>$this</Code>: Instance of calling class</>,
          <><Code>static</Code>: Late static binding return</>,
          <><Code>static&lt;T&gt;</Code>: <Code>static</Code> with type arguments, inside a generic class</>,
          <><Code>callable-object</Code> / <Code>callable-array</Code>: Callable that is an object / an array</>,
          <><Code>callable(int, int=): string</Code>: Callable with optional second param</>,
          <><Code>callable(string &amp;$bar): mixed</Code>: Callable with by-reference param</>,
          <><Code>callable(float...): float</Code>: Callable with variadic params</>,
          <><Code>\Closure(int, string): bool</Code>: Narrower Closure type (preferred)</>,
          <><Code>pure-callable(int): string</Code> / <Code>pure-Closure(int): string</Code>: Callable / Closure with no side effects</>,
          <><Code>static-closure(int): string</Code> / <Code>static-pure-closure(int): string</Code>: Closure without <Code>$this</Code> (since PHPStan 2.2.3)</>,
          <><Code>Closure&lt;T&gt;(T, int): T</Code>: Generic Closure, declares its own type param</>,
          <><Code>A &amp; B</Code>: Intersection (must be A AND B)</>,
          <><Code>A | B</Code>: Union (A or B)</>
        ]} />

        <SubHeader>Generics & Reusability</SubHeader>
        <List items={[
          <><Code>@template T</Code>: Declare type variable</>,
          <><Code>@template T of Foo</Code>: Restrict T to subtype of Foo</>,
          <><Code>@template T = string</Code>: Declare T with a default type</>,
          <><Code>@template T of Foo = Bar</Code>: Restrict T and give it a default</>,
          <><Code>@template-covariant T</Code>: T only appears in output (read-only) positions</>,
          <><Code>Collection&lt;covariant T&gt;</Code> / <Code>Collection&lt;contravariant T&gt;</Code>: Call-site variance, also accept subtypes / supertypes</>,
          <><Code>Collection&lt;*&gt;</Code>: Any type argument, reads and writes are restricted</>,
          <><Code>@extends Base&lt;T&gt;</Code>: Specifies type T for parent</>,
          <><Code>@implements I&lt;T&gt;</Code>: Specifies type T for interface</>,
          <><Code>@use Trait&lt;T&gt;</Code>: Specifies type T for a generic trait, above the <Code>use</Code> inside the class</>,
          <><Code>template-type&lt;TBox, Box, 'T'&gt;</Code>: Type argument that <Code>TBox</Code> has for template <Code>T</Code> of <Code>Box</Code></>,
          <><Code>new&lt;self::TYPES[K]&gt;</Code>: Object type created from a <Code>class-string</Code> type</>,
          <><Code>@phpstan-type UserData array{'{'}id: int, name: string{'}'}</Code>: Alias for complex types</>,
          <><Code>@phpstan-import-type</Code>: Import alias from another scope</>,
          <><Code>@phpstan-type Json scalar|null|array&lt;Json&gt;</Code>: Recursive alias (since PHPStan 2.4.0)</>,
          <><Code>@phpstan-type Page&lt;T, U = null&gt; array{'{'}items: list&lt;T&gt;, meta: U{'}'}</Code>: Generic alias (since PHPStan 2.4.0)</>,
          <><Code>@phpstan-type</Code> / <Code>@phpstan-import-type</Code> above a function: Alias that is only visible in this function (since PHPStan 2.4.0)</>
        ]} />

        <SubHeader>Constraints & Logic</SubHeader>
        <List items={[
          <><Code>'a'|'b'</Code>: Literal values</>,
          <><Code>Foo::ADMIN_*</Code>: Constants matching prefix</>,
          <><Code>Foo::*FOO*</Code>: Constants containing substring</>,
          <><Code>Foo::*</Code>: All constants on Foo</>,
          <><Code>key-of&lt;Foo::TYPES&gt;</Code>: Union of valid array keys</>,
          <><Code>value-of&lt;Foo::TYPES&gt;</Code>: Union of valid array values</>,
          <><Code>@phpstan-assert T $v</Code>: Assert type after call</>,
          <><Code>@phpstan-assert-if-true T $v</Code>: Assert if returns true</>,
          <><Code>@phpstan-assert-if-false T $v</Code>: Assert if returns false</>,
          <><Code>@phpstan-assert-if-true =T $v</Code>: Assert if returns true, leave the false branch alone</>,
          <><Code>@phpstan-assert !null $this-&gt;getName()</Code>: Negated type; also works for getters and properties</>,
          <><Code>@phpstan-assert-if-true T $this-&gt;prop</Code> above a <Code>get</Code> hook: Assert if the property is true (since PHPStan 2.4.0)</>,
          <><Code>@return ($asFloat is true ? float : string)</Code>: Conditional return type</>,
          <><Code>@return never</Code>: Function always throws or exits</>,
          <><Code>@param-out T $v</Code>: Type after function finishes</>,
          <><Code>@throws T</Code>: Documents a thrown exception (enforced only with <Code>missingCheckedExceptionInThrows</Code>)</>,
          <><Code>@phpstan-impure</Code>: Result can change between two calls, PHPStan must not remember it</>,
          <><Code>@phpstan-pure</Code>: Marks function as side-effect free, PHPStan checks it</>
        ]} />

        <SubHeader>Other PHPDoc Tags</SubHeader>
        <P>
          One line each; see <Link href="https://phpstan.org/writing-php-code/phpdocs-basics">PHPDocs Basics</Link> for the details.
        </P>
        <List items={[
          <><Code>@phpstan-param</Code> / <Code>@phpstan-return</Code> / <Code>@phpstan-var</Code>: Advanced type for PHPStan next to a plain <Code>@param</Code> / <Code>@return</Code> / <Code>@var</Code> for other tools</>,
          <><Code>@phpstan-consistent-constructor</Code>: Child classes keep the constructor signature, so <Code>new static()</Code> is safe</>,
          <><Code>@phpstan-sealed Foo|Bar</Code>: Only these types may extend or implement it (since PHPStan 2.1.18)</>,
          <><Code>@phpstan-self-out self&lt;T|U&gt;</Code>: Type of the object after the method call</>,
          <><Code>@param-closure-this Foo $fn</Code>: What <Code>$this</Code> is inside the passed closure</>,
          <><Code>@param-immediately-invoked-callable $fn</Code> / <Code>@param-later-invoked-callable $fn</Code>: When the passed callable runs</>,
          <><Code>@pure-unless-callable-is-impure $fn</Code>: Pure as long as the passed callable is pure (since PHPStan 2.2)</>,
          <><Code>@pure-unless-parameter-passed $count</Code>: Pure as long as the optional by-reference parameter is not passed (since PHPStan 2.3.0)</>,
          <><Code>@phpstan-all-methods-impure</Code> / <Code>@phpstan-all-methods-pure</Code>: Default for all methods of a class (since PHPStan 2.1.39)</>,
          <><Code>@phpstan-require-extends Foo</Code> / <Code>@phpstan-require-implements Foo</Code>: What a class needs to use an interface or trait</>,
          <><Code>@mixin Foo</Code>: Unknown methods and properties are forwarded to <Code>Foo</Code></>,
          <><Code>@property T $name</Code> / <Code>@method T name()</Code>: Members behind <Code>__get</Code>, <Code>__set</Code> and <Code>__call</Code></>,
          <><Code>@readonly</Code> / <Code>@immutable</Code>: Property / all properties of a class must not be reassigned</>,
          <><Code>@final</Code>: Must not be extended or overridden</>,
          <><Code>@internal</Code>: Not for use outside of its root namespace (reported with bleeding edge)</>,
          <><Code>@no-named-arguments</Code>: Callers must not use named arguments</>
        ]} />
        <P>
          Two more places for types live outside of your PHP code: <Code>typeAliases</Code> in <Code>phpstan.neon</Code> defines <Link href="https://phpstan.org/writing-php-code/phpdoc-types#global-type-aliases">global type aliases</Link>, and <Link href="https://phpstan.org/user-guide/stub-files">stub files</Link> correct the PHPDocs of third-party code.
        </P>

        <SubHeader>Suppression</SubHeader>
        <List items={[
          <><Code>@phpstan-ignore error.identifier (reason)</Code>: Ignore a specific error identifier</>,
          <><Code>@phpstan-ignore-next-line</Code>: Ignore next line</>,
          <><Code>@phpstan-ignore-line</Code>: Ignore current line</>,
          <><Code>reportIgnoresWithoutComments: true</Code>: Require a reason and an identifier for every ignore (since PHPStan 2.1.41)</>,
          <><Code>phpstan analyse --fix</Code>: Remove outdated ignores and, with <Code>reportIgnoresWithoutComments: true</Code>, convert blanket ignores to identifiers (since PHPStan 2.3.5)</>
        ]} />

        <P>
          <Strong>Final Thoughts:</Strong> Treat PHPDocs as contracts, not comments. Don’t use <Code>array</Code> when you mean <Code>non-empty-list&lt;literal-string&gt;</Code>. Refactor complex array shapes into DTOs when they get hairy. Rely on tools, not convention. Let PHPStan hold the line.
        </P>
      </>
    ),
    codeBlocks: [
      {
        language: 'php',
        label: 'Copy-Paste Master Template',
        code: `/**
 * @template T of object
 * @phpstan-type Shape array{id: int, name: string}
 */
class MasterCheatsheet {
    /** @var list<T> */
    private array $items = [];

    /** @return T|null */
    public function first(): ?object {
        return $this->items[0] ?? null;
    }

    /**
     * @param non-empty-string $key
     * @param positive-int $count
     * @param 'asc'|'desc' $order
     * @return ($order is 'asc' ? list<Shape> : array<string, Shape>)
     * @throws RuntimeException
     */
    public function query(string $key, int $count, string $order): array {
        return [];
    }
}`,
        explanation: "This snippet combines almost everything: Generics (`@template`), Type Aliases (`@phpstan-type`), Strict Scalars (`non-empty-string`, `positive-int`), Literals (`'asc'|'desc'`), Conditional Return Types, and Exceptions (`@throws`). Copy this to test your PHPStan configuration!"
      }
    ]
  }
];

export const PHPSTAN_TYPE_CATEGORIES: GuideExportTypeCategory[] = [
  {
    title: 'Scalar & Refined Pseudo-Types',
    types: [
      { type: 'non-empty-string', description: "String that's never ''", example: "/** @param non-empty-string $username */" },
      { type: 'non-falsy-string', description: "Truthy string (not '' or '0'); alias: truthy-string", example: "/** @param non-falsy-string $token */" },
      { type: 'numeric-string', description: 'String that parses to a number', example: "/** @param numeric-string $amount */" },
      { type: 'literal-string', description: 'String known at compile time', example: "/** @param literal-string $sql */" },
      { type: 'lowercase-string', description: 'String where strtolower($s) === $s', example: "/** @param lowercase-string $slug */" },
      { type: 'non-empty-lowercase-string', description: 'Non-empty lowercase string', example: "/** @param non-empty-lowercase-string $slug */" },
      { type: 'uppercase-string', description: 'String where strtoupper($s) === $s', example: "/** @param uppercase-string $countryCode */" },
      { type: 'non-empty-uppercase-string', description: 'Non-empty uppercase string', example: "/** @param non-empty-uppercase-string $countryCode */" },
      { type: 'non-empty-literal-string', description: 'Non-empty literal (compile-time) string', example: "/** @param non-empty-literal-string $query */" },
      { type: 'decimal-int-string', description: "String PHP converts to an integer array key, e.g. '0', '42', '-1' (since PHPStan 2.2.0)", example: "/** @param decimal-int-string $id */ // '0', '42', '-1'" },
      { type: 'non-decimal-int-string', description: "String that stays a string array key, e.g. '+1', '00', 'foo' (since PHPStan 2.2.0)", example: "/** @param non-decimal-int-string $key */ // '+1', '00', 'foo'" },
      { type: 'positive-int', description: 'Integer > 0', example: "/** @param positive-int $id */" },
      { type: 'negative-int', description: 'Integer < 0', example: "/** @param negative-int $offset */" },
      { type: 'non-negative-int', description: 'Integer >= 0', example: "/** @param non-negative-int $count */" },
      { type: 'non-positive-int', description: 'Integer <= 0', example: "/** @param non-positive-int $delta */" },
      { type: 'non-zero-int', description: 'Any integer except 0', example: "/** @param non-zero-int $divisor */" },
      { type: 'int<0, 100>', description: 'Integer constrained to an explicit range', example: "/** @param int<0, 100> $percent */" },
      { type: 'int<min, 100>', description: 'Integer with upper bound only', example: "/** @param int<min, 0> $debt */ // any negative int or zero" },
      { type: 'int<50, max>', description: 'Integer with lower bound only', example: "/** @param int<1, max> $id */ // any positive int" },
      { type: 'int-mask<1, 2, 4>', description: 'Bitmask composable from listed integers (plus 0)', example: "/** @param int-mask<1, 2, 4> $flags */" },
      { type: 'int-mask-of<Flags::*>', description: 'Bitmask from wildcard constants', example: "/** @param int-mask-of<JsonFlags::*> $flags */" },
      { type: 'positive-float', description: 'Float > 0 (since PHPStan 2.3.6)', example: "/** @param positive-float $price */" },
      { type: 'negative-float', description: 'Float < 0 (since PHPStan 2.3.6)', example: "/** @param negative-float $loss */" },
      { type: 'non-negative-float', description: 'Float >= 0 (since PHPStan 2.3.6)', example: "/** @param non-negative-float $distance */" },
      { type: 'non-positive-float', description: 'Float <= 0 (since PHPStan 2.3.6)', example: "/** @param non-positive-float $discount */" },
      { type: 'float<0.0, 1.0>', description: 'Float within inclusive bounds; min or max leaves one side open (since PHPStan 2.3.6)', example: "/** @param float<0.0, 1.0> $opacity\n * @param float<0.5, max> $zoom */" },
      { type: 'finite-float', description: 'Any float except INF, -INF and NAN (since PHPStan 2.3.6)', example: "/** @param finite-float $ratio */" },
      { type: 'numeric', description: 'int, float, or numeric-string', example: "/** @param numeric $amount */" },
      { type: 'scalar', description: 'int, float, string, or bool', example: "/** @param scalar|null $value */" },
      { type: 'empty-scalar', description: "Falsy scalar: 0, 0.0, '', '0', or false", example: "/** @param empty-scalar $value */" },
      { type: 'non-empty-scalar', description: 'Truthy scalar', example: "/** @param non-empty-scalar $value */" },
      { type: 'non-empty-mixed', description: 'Any truthy value', example: "/** @param non-empty-mixed $value */" },
      { type: 'open-resource', description: 'Same as resource; PHPStan does not track whether it is open or closed (closed-resource works the same way)', example: "/** @param open-resource $stream */" },
      { type: 'class-string<T>', description: 'Fully qualified class name (subtype of T)', example: "/** @template T of object\n * @param class-string<T> $cls\n * @return T */" },
      { type: 'interface-string<T>', description: 'Alias of class-string<T>: documents an interface name, but PHPStan accepts any class name', example: "/** @param interface-string<Countable> $iface */" },
      { type: 'trait-string', description: 'Alias of class-string: documents a trait name, but PHPStan accepts any class name', example: "/** @param trait-string $trait */" },
      { type: 'enum-string<T>', description: 'String is a PHP 8.1+ enum class name', example: "/** @param enum-string<BackedEnum> $enumClass */" },
      { type: 'callable-string', description: 'String PHP considers a valid callable', example: "/** @param callable-string $fn */ // e.g. 'trim', 'Foo::bar'" },
      { type: 'never', description: 'Bottom type — function always throws or exits', example: "/** @return never */\nfunction abort(string $msg): never { throw new \\RuntimeException($msg); }" },
      { type: 'noreturn', description: 'Alias for never, like never-return, never-returns and no-return', example: "/** @return noreturn */ // identical to @return never" }
    ]
  },
  {
    title: 'Array & List Types',
    types: [
      { type: 'list<T>', description: '0-based sequential array', example: "/** @param list<string> $emails */" },
      { type: 'non-empty-list<T>', description: 'List with at least one element', example: "/** @param non-empty-list<int> $ids */" },
      { type: 'array<K, V>', description: 'Associative array / map', example: "/** @param array<string, User> $map */" },
      { type: 'non-empty-array<K, V>', description: 'Associative array with at least one element', example: "/** @param non-empty-array<string, int> $scores */" },
      { type: 'array{key: T}', description: 'Structured array with required keys', example: "/** @param array{id: int, name: string} $user */" },
      { type: 'array{key?: T}', description: 'Structured array with optional keys', example: "/** @param array{id: int, nickname?: string} $user */" },
      { type: 'array{key: T, ...}', description: 'Unsealed shape: the listed keys plus any others (since PHPStan 2.2)', example: "/** @param array{id: int, ...} $row */" },
      { type: 'array{key: T, ...<K, V>}', description: 'Unsealed shape with a key and value type for the other keys (since PHPStan 2.2)', example: "/** @param array{id: int, ...<string, scalar>} $row */" },
      { type: 'list{T, U}', description: 'Tuple: a list with one type per position', example: "/** @param list{int, string} $pair */" },
      { type: 'list{T, U, ...<V>}', description: 'Tuple with more values of one type at the end (since PHPStan 2.2)', example: "/** @param list{int, string, ...<int>} $row */" },
      { type: 'array{a: T, ...}&array{b: U, ...}', description: 'Both shapes combined, for example two type aliases (since PHPStan 2.2)', example: "/** @param array{id: int, ...<string, scalar>}&array{name: string, ...<string, scalar>} $row */" },
      { type: 'associative-array', description: 'Alias of array', example: "/** @param associative-array<string, int> $map */" },
      { type: 'iterable<K, V>', description: 'Array or Traversable with these key and value types', example: "/** @param iterable<int, User> $users */" },
      { type: 'array-key', description: 'int|string — any valid PHP array key', example: "/** @param array-key $k */" },
      { type: "MyArray['key']", description: "Offset access — type of key 'key' in a type alias", example: "/** @phpstan-type Row array{id: int, name: string} */\nclass RowReader {\n    /** @param Row $row\n     * @return Row['id'] */ // returns int\n    public function readId(array $row): int { return $row['id']; }\n}" },
      { type: 'T[K]', description: 'Generic offset access — type of key K in type T', example: "/** @template T of array<string, mixed>\n * @template K of key-of<T>\n * @param T $arr\n * @param K $key\n * @return T[K] */" },
      { type: 'array<K of key-of<Config>, Config[K]>', description: 'The value type depends on the key; iterating sees the union of all values (since PHPStan 2.4.0)', example: "/** @phpstan-type Config array{host: string, port: int}\n * @param array<K of key-of<Config>, Config[K]> $overrides */ // $overrides['port'] is int" },
      { type: 'class-string-map<T of Foo, T>', description: 'Class names mapped to an instance of that class (since PHPStan 2.4.0)', example: "/** @param class-string-map<T of object, T> $services */ // $services[Foo::class] is Foo" }
    ]
  },
  {
    title: 'Object Shape Types',
    types: [
      { type: 'object{foo: int, bar: string}', description: 'Object with required properties', example: "/** @return object{id: int, name: string} */" },
      { type: 'object{foo: int, bar?: string}', description: 'Object with optional property', example: "/** @param object{id: int, label?: string} $o */" },
      { type: 'object{foo: int}&stdClass', description: 'Writable object shape intersected with stdClass', example: "/** @return object{x: int, y: int}&stdClass */" },
      { type: 'list<object{id: int}&stdClass>', description: 'List of writable object shapes', example: "/** @return list<object{id: int, name: string}&stdClass> */" }
    ]
  },
  {
    title: 'Object, Class & Callable Types',
    types: [
      { type: 'object', description: 'Any object', example: "/** @param object $obj */" },
      { type: 'self', description: 'Current class, excluding child overrides', example: "/** @return self */" },
      { type: '$this', description: 'Current instance type for fluent APIs', example: "/** @return $this */\npublic function setName(string $n): static { $this->name = $n; return $this; }" },
      { type: 'static', description: 'Late static binding return type; new static() needs @phpstan-consistent-constructor or a final class', example: "/** @phpstan-consistent-constructor */\nclass Model {\n    /** @return static */\n    public static function create(): static { return new static(); }\n}" },
      { type: 'static<T>', description: 'static with type arguments, inside a generic class', example: "/** @template T */\ninterface Stack {\n    /** @param T $item\n     * @return static<T> */\n    public function push(mixed $item): static;\n}" },
      { type: 'callable-object', description: 'Object that is callable (has __invoke)', example: "/** @param callable-object $handler */" },
      { type: 'callable-array', description: 'Array that is callable, like [$object, \'method\']', example: "/** @param callable-array $handler */" },
      { type: 'callable(int, int=): string', description: 'Callable with optional second param', example: "/** @param callable(int, int=): string $fn */" },
      { type: 'callable(string &$bar): mixed', description: 'Callable with by-reference param', example: "/** @param callable(string &$out): void $fn */" },
      { type: 'callable(float...): float', description: 'Callable with variadic params', example: "/** @param callable(float...): float $reducer */" },
      { type: '\\Closure(int, string): bool', description: 'Narrower Closure type (preferred over callable)', example: "/** @param \\Closure(int, string): bool $validator */" },
      { type: 'pure-callable(int): string', description: 'Callable with no side effects', example: "/** @param pure-callable(int): string $formatter */" },
      { type: 'pure-Closure(int): string', description: 'Closure with no side effects', example: "/** @param pure-Closure(int): string $serializer */" },
      { type: 'static-closure(int): string', description: 'Closure that is not bound to $this (since PHPStan 2.2.3)', example: "/** @param static-closure(int): string $formatter */" },
      { type: 'static-pure-closure(int): string', description: 'Closure that is not bound to $this and has no side effects (since PHPStan 2.2.3)', example: "/** @param static-pure-closure(int): string $formatter */" },
      { type: 'Closure<T>(T, int): T', description: 'Generic Closure that declares its own T; do not add @template T to the function as well', example: "/** @param Closure<T>(T, int): T $fn */" },
      { type: 'A & B', description: 'Intersection type: must satisfy both A and B', example: "/** @param Stringable&Countable $obj */" },
      { type: 'A | B', description: 'Union type: may satisfy either A or B', example: "/** @param string|int $id */" }
    ]
  },
  {
    title: 'Generics & Reusability',
    types: [
      { type: '@template T', description: 'Declare a generic type variable', example: "/** @template T\n * @param T $item\n * @return T */" },
      { type: '@template T of Foo', description: 'Constrain T to a subtype of Foo', example: "/** @template T of \\Exception\n * @param T $e\n * @return T */" },
      { type: '@template T = string', description: 'Declare T with a default type', example: "/** @template T = string\n * @param T $val */" },
      { type: '@template T of Foo = Bar', description: 'Constrain T and give it a default type', example: "/** @template TKey of array-key = string\n * @param TKey $key */" },
      { type: '@template-covariant T', description: 'T only appears in output (read-only) positions', example: "/** @template-covariant T */\ninterface ReadonlyBox {\n    /** @return T */\n    public function get(): mixed;\n}" },
      { type: 'Collection<covariant T>', description: 'Call-site covariance: also accepts Collection<Subtype>, which can only be read', example: "/** @param Collection<covariant User> $users */" },
      { type: 'Collection<contravariant T>', description: 'Call-site contravariance: also accepts Collection<Supertype>, which T can be added to', example: "/** @param Collection<contravariant User> $sink */" },
      { type: 'Collection<*>', description: 'Star projection: any type argument, reads and writes are restricted', example: "/** @param Collection<*> $any */" },
      { type: '@extends Base<T>', description: 'Specify the generic parent type', example: "/** @template T\n * @extends Collection<T> */\nclass MyList extends Collection {}" },
      { type: '@implements I<T>', description: 'Specify the generic interface type', example: "/** @implements Repository<User> */\nclass UserRepo implements Repository {}" },
      { type: '@use Trait<T>', description: 'Specify the generic type for a used trait; the tag belongs above the use statement inside the class', example: "class Settings {\n    /** @use AttributeTrait<array{name: string}> */\n    use AttributeTrait;\n}" },
      { type: "template-type<TBox, Box, 'T'>", description: 'Type argument that TBox has for template T of the generic class Box', example: "/** @template TUsers of Collection<covariant User>\n * @param TUsers $users\n * @return template-type<TUsers, Collection, 'T'> */" },
      { type: 'new<self::TYPES[K]>', description: 'Object type created from a class-string type', example: "final class Factory {\n    private const TYPES = ['date' => \\DateTimeImmutable::class];\n    /** @template K of key-of<self::TYPES>\n     * @param K $name\n     * @return new<self::TYPES[K]> */\n    public static function make(string $name): object { $class = self::TYPES[$name]; return new $class(); }\n}" },
      { type: '@phpstan-type UserData array{id: int, name: string}', description: 'Create a reusable type alias scoped to the class', example: "/** @phpstan-type UserData array{id: int, name: string} */\nclass UserService {}" },
      { type: '@phpstan-import-type', description: 'Import a type alias from another class', example: "/** @phpstan-import-type UserData from UserService */\nclass OrderService {}" },
      { type: '@phpstan-type Json scalar|null|array<Json>', description: 'Recursive type alias; the alias has to be inside an array, iterable, generic object, shape, or callable (since PHPStan 2.4.0)', example: "/** @phpstan-type Json scalar|null|array<Json> */\ninterface JsonClient {\n    /** @param Json $data */\n    public function send(mixed $data): void;\n}" },
      { type: '@phpstan-type Page<T, U = null> array{items: list<T>, meta: U}', description: 'Generic type alias; bounds and defaults work like in @template (since PHPStan 2.4.0)', example: "/** @phpstan-type Page<T, U = null> array{items: list<T>, meta: U} */\ninterface UserPages {\n    /** @return Page<User> */\n    public function first(): array;\n}" },
      { type: '@phpstan-type above a function', description: 'Type alias that is only visible in this function; @phpstan-import-type works there as well (since PHPStan 2.4.0)', example: "/** @phpstan-type Position array{x: int, y: int}\n * @param Position $from\n * @return Position */\nfunction moveRight(array $from): array { return ['x' => $from['x'] + 1, 'y' => $from['y']]; }" }
    ]
  },
  {
    title: 'Constraints & Logic',
    types: [
      { type: "'a'|'b'", description: 'Literal union of allowed string values', example: "/** @param 'asc'|'desc' $dir */" },
      { type: 'Foo::ADMIN_*', description: 'Constants matching a prefix', example: "/** @param Permissions::ADMIN_* $perm */" },
      { type: 'Foo::*FOO*', description: 'Constants containing a substring', example: "/** @param Status::*ACTIVE* $s */" },
      { type: 'Foo::*', description: 'All constants on a class or enum', example: "/** @param Direction::* $dir */" },
      { type: 'key-of<Foo::TYPES>', description: 'Union of valid keys of an array constant', example: "/** @param key-of<Foo::TYPES> $type */ // for TYPES = ['admin' => 1, 'editor' => 2]: 'admin'|'editor'" },
      { type: 'value-of<Foo::TYPES>', description: 'Union of valid values of an array constant or backed enum', example: "/** @return value-of<Foo::TYPES> */ // for TYPES = ['admin' => 1, 'editor' => 2]: 1|2" },
      { type: '@phpstan-assert T $v', description: 'Assert the type of an argument after a call', example: "/** @phpstan-assert \\stdClass $obj */\nfunction assertStd(mixed $obj): void { if (!$obj instanceof \\stdClass) throw new \\Exception(); }" },
      { type: '@phpstan-assert-if-true T $v', description: 'Assert the type when the call returns true', example: "/** @phpstan-assert-if-true \\stdClass $obj */\nfunction isStd(mixed $obj): bool { return $obj instanceof \\stdClass; }" },
      { type: '@phpstan-assert-if-false T $v', description: 'Assert the type when the call returns false', example: "/** @phpstan-assert-if-false null $obj */\nfunction exists(mixed $obj): bool { return $obj !== null; }" },
      { type: '@phpstan-assert-if-true =T $v', description: 'Like @phpstan-assert-if-true, but does not narrow the false branch; use it when false can have other reasons', example: "/** @phpstan-assert-if-true =non-empty-string $email */\nfunction isEmail(string $email): bool { return str_contains($email, '@'); }" },
      { type: '@phpstan-assert !T $v', description: 'Negated type: the argument is anything but T', example: "/** @phpstan-assert !null $v */\nfunction assertNotNull(mixed $v): void { if ($v === null) throw new \\Exception(); }" },
      { type: '@phpstan-assert-if-true !null $this->getName()', description: 'Assert what a getter or property of the same object returns', example: "interface Named {\n    /** @phpstan-assert-if-true !null $this->getName() */\n    public function hasName(): bool;\n    public function getName(): ?string;\n}" },
      { type: '@phpstan-assert-if-true T $this->prop above a get hook', description: 'Assert the type when a property with a get hook (PHP 8.4) is true; the tag belongs above get, not above the property (since PHPStan 2.4.0)', example: "class Article {\n    public ?string $sponsor = null;\n    public bool $sponsored {\n        /** @phpstan-assert-if-true !null $this->sponsor */\n        get => $this->sponsor !== null;\n    }\n}" },
      { type: '@return ($asFloat is true ? float : string)', description: 'Conditional return type based on an input value', example: "/** @param bool $asFloat\n * @return ($asFloat is true ? float : string) */\nfunction convert(bool $asFloat, string $v): float|string { return $asFloat ? (float)$v : $v; }" },
      { type: '@return never', description: 'Function always throws or exits', example: "/** @return never */\nfunction abort(string $msg): never { throw new \\RuntimeException($msg); }" },
      { type: '@param-out T $v', description: 'Type of a by-reference parameter after the call completes', example: "/** @param-out int $result */\nfunction compute(int &$result): void { $result = 42; }" },
      { type: '@throws T', description: 'Document a thrown exception; callers are only checked if exceptions.check.missingCheckedExceptionInThrows is enabled', example: "/** @throws \\InvalidArgumentException */\nfunction validate(string $v): void { if ($v === '') throw new \\InvalidArgumentException(); }" },
      { type: '@phpstan-impure', description: 'The result can change between two calls; without it, PHPStan remembers the return value of the first call', example: "/** @phpstan-impure */\nfunction rollDice(): int { return random_int(1, 6); }" },
      { type: '@phpstan-pure', description: 'Mark a function as side-effect free; PHPStan checks it', example: "/** @phpstan-pure */\nfunction add(int $a, int $b): int { return $a + $b; }" }
    ]
  },
  {
    title: 'Other PHPDoc Tags',
    types: [
      { type: '@phpstan-param T $v', description: 'Advanced type for PHPStan next to a plain @param for other tools; @phpstan-return and @phpstan-var work the same way', example: "/** @param int[] $ids\n * @phpstan-param non-empty-list<positive-int> $ids */" },
      { type: '@phpstan-consistent-constructor', description: 'Child classes must keep the constructor signature, which makes new static() safe', example: "/** @phpstan-consistent-constructor */\nclass Money {\n    public function __construct(public int $amount) {}\n    public static function of(int $amount): static { return new static($amount); }\n}" },
      { type: '@phpstan-sealed T', description: 'Only the listed types may extend the class or implement the interface, so a match over them needs no default (since PHPStan 2.1.18)', example: "/** @phpstan-sealed CardPayment|CashPayment */\ninterface Payment {}\nfinal class CardPayment implements Payment {}\nfinal class CashPayment implements Payment {}" },
      { type: '@phpstan-self-out T', description: 'Type of the current object after the method call', example: "/** @template T */\ninterface Bag {\n    /** @template U\n     * @param U $item\n     * @phpstan-self-out self<T|U> */\n    public function add(mixed $item): void;\n}" },
      { type: '@param-closure-this T $fn', description: 'Type of $this inside the passed closure', example: "/** @param-closure-this User $fn */\nfunction asUser(\\Closure $fn): void { \\Closure::bind($fn, new User())(); }" },
      { type: '@param-immediately-invoked-callable $fn', description: 'The callable runs during the call; the default for functions. @param-later-invoked-callable is the opposite and the default for methods', example: "interface Transaction {\n    /** @param-immediately-invoked-callable $fn */\n    public function run(callable $fn): void;\n}" },
      { type: '@pure-unless-callable-is-impure $fn', description: 'The function is pure as long as the passed callable is pure (since PHPStan 2.2)', example: "/** @param callable(int): int $fn\n * @param list<int> $items\n * @return list<int>\n * @pure-unless-callable-is-impure $fn */\nfunction mapIntegers(callable $fn, array $items): array {\n    $result = [];\n    foreach ($items as $item) { $result[] = $fn($item); }\n    return $result;\n}" },
      { type: '@pure-unless-parameter-passed $count', description: 'The function is pure as long as this optional by-reference parameter is not passed (since PHPStan 2.3.0)', example: "/** @param-out int $count\n * @pure-unless-parameter-passed $count */\nfunction trimAll(string $text, int &$count = 0): string { $count = 1; return trim($text); }" },
      { type: '@phpstan-all-methods-impure', description: 'All methods of the class are impure, unless a method has its own tag; @phpstan-all-methods-pure is the opposite (since PHPStan 2.1.39)', example: "/** @phpstan-all-methods-impure */\ninterface JobQueue {\n    public function count(): int;\n}" },
      { type: '@phpstan-require-extends T', description: 'Classes that use this interface or trait must extend T', example: "/** @phpstan-require-extends \\Exception */\ninterface HttpError {}" },
      { type: '@phpstan-require-implements T', description: 'Classes that use this trait must implement T', example: "/** @phpstan-require-implements \\Countable */\ntrait CountsItems {}\nclass Items implements \\Countable {\n    use CountsItems;\n    public function count(): int { return 0; }\n}" },
      { type: '@mixin T', description: 'Unknown methods and properties are forwarded to T', example: "/** @mixin User */\nclass UserProxy {\n    /** @param list<mixed> $args */\n    public function __call(string $method, array $args): mixed { return null; }\n}" },
      { type: '@property T $name', description: 'Property behind __get and __set; also @property-read and @property-write', example: "/** @property-read positive-int $id */\nclass Account {\n    public function __get(string $name): mixed { return 1; }\n}" },
      { type: '@method T name()', description: 'Method behind __call', example: "/** @method int countByStatus(string $status) */\nclass Orders {\n    /** @param list<mixed> $args */\n    public function __call(string $method, array $args): mixed { return 0; }\n}" },
      { type: '@readonly', description: 'Property must not be reassigned; @immutable above a class does this for all its properties', example: "class Point {\n    /** @readonly */\n    public int $x;\n    public function __construct(int $x) { $this->x = $x; }\n}" },
      { type: '@final', description: 'Class, method, property, or constant must not be extended or overridden', example: "/** @final */\nclass Invoice {}" },
      { type: '@internal', description: 'Not for use outside of its root namespace; reported with bleeding edge', example: "/** @internal */\nclass Cache {}" },
      { type: '@no-named-arguments', description: 'Callers must not use named arguments', example: "/** @no-named-arguments */\nfunction move(int $from, int $to): void {}" }
    ]
  },
  {
    title: 'Suppression',
    types: [
      { type: '@phpstan-ignore error.identifier (reason)', description: 'Ignore a specific error identifier on the next line, or on the same line if the comment is behind code; the reason is required with reportIgnoresWithoutComments', example: "// @phpstan-ignore offsetAccess.nonOffsetAccessible (legacy data)\n$x = $arr['key'];" },
      { type: '@phpstan-ignore-next-line', description: 'Ignore all errors on the next line; with reportIgnoresWithoutComments: true, phpstan analyse --fix converts it to @phpstan-ignore (since PHPStan 2.3.5)', example: "// @phpstan-ignore-next-line\n$x = $arr['key'];" },
      { type: '@phpstan-ignore-line', description: 'Ignore all errors on the current line; with reportIgnoresWithoutComments: true, phpstan analyse --fix converts it to @phpstan-ignore (since PHPStan 2.3.5)', example: "$x = $arr['key']; // @phpstan-ignore-line" }
    ]
  }
];

export const PHPSTAN_BEST_PRACTICES: GuideExportBestPractice[] = [
  {
    title: 'Native Types First',
    description: "Don't duplicate native PHP types in PHPDoc blocks unless the annotation is refining them."
  },
  {
    title: 'Prefer Precise Arrays',
    description: "Use array shapes like array{key: Type}, lists, or DTOs instead of a generic array type."
  },
  {
    title: 'Document Exceptions',
    description: 'Use @throws to document thrown exceptions. PHPStan only forces callers to handle or redeclare them if exceptions.check.missingCheckedExceptionInThrows is enabled.'
  },
  {
    title: 'Mark Impure Functions',
    description: 'PHPStan remembers what a function returned. Use @phpstan-impure when the next call can return something else, such as random numbers, the time, or a database result. Use @phpstan-pure only when a function has no side effects such as IO, global writes, or database calls.'
  },
  {
    title: 'Refactor Complex Shapes',
    description: 'Move large array shapes into @phpstan-type aliases or dedicated DTO/value objects.'
  },
  {
    title: 'Suppress by Identifier',
    description: 'Use @phpstan-ignore with the error identifier and a reason in parentheses, not @phpstan-ignore-line or @phpstan-ignore-next-line.'
  },
  {
    title: 'Treat PHPDocs as Contracts',
    description: "Write the most specific type you mean, and rely on PHPStan to enforce it instead of team convention."
  }
];

export const GUIDE_EXPORT_DATA: GuideExportPayload = {
  title: 'PHPStan Guide JSON Export',
  description: 'A structured reference of the most useful PHPStan PHPDoc types and tags, best practices, and annotated PHP examples. Designed for copy-paste into LLM workflows or AI tooling to provide accurate PHPStan type knowledge.',
  usage: 'Paste this JSON into your LLM context with a prompt like: "Using the PHPStan type reference below, help me annotate the following PHP code." The `typeCategories` array contains the most useful types and tags with a description and a minimal usage example. It is not complete: see https://phpstan.org/writing-php-code/phpdoc-types and https://phpstan.org/writing-php-code/phpdocs-basics for everything PHPStan supports. All examples were checked with the PHPStan version in `phpstanVersion` at level max. The `examples` array contains longer, real-world annotated PHP snippets grouped by topic. If an example has a `setup`, its `code` needs these declarations before it. The `bestPractices` array lists concise rules-of-thumb. `allTypes` is a flat list of all type strings for quick lookup.',
  phpstanVersion: PHPSTAN_VERSION,
  generatedFrom: 'https://github.com/voku/PHPStanGuide',
  bestPractices: PHPSTAN_BEST_PRACTICES,
  typeCategories: PHPSTAN_TYPE_CATEGORIES,
  allTypes: PHPSTAN_TYPE_CATEGORIES.flatMap((category) => category.types.map((entry) => entry.type)),
  examples: GUIDE_SECTIONS.flatMap((section) =>
    section.codeBlocks.map((block) => ({
      sectionId: section.id,
      sectionTitle: section.title,
      label: block.label ?? 'PHP',
      setup: block.setup,
      code: block.code,
      explanation: typeof block.explanation === 'string' ? block.explanation : undefined
    }))
  )
};
