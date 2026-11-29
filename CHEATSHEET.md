# TypeScript Cheat Sheet

_Auto-generated from the TypeScript Explorer lessons. One master memory hook + the key commands per lesson._

## 01 · Meet TypeScript

> ★ "TypeScript = JavaScript that checks itself before it runs."

| Command | What it does |
|---|---|
| `let x: number = 1` | annotate a variable |
| `npx tsc` | type-check + emit JS |
| `node main.js` | run the output |
| `file(line,col): error TSxxxx` | read errors |
| `"strict": true` | turn on strong checks |
| `npx tsc --init` | create tsconfig.json |

**Memory hooks:**

- **JavaScript, plus types**: "Same JavaScript, now with labels."
- **tsc catches the bug first**: "Red in tsc, not red in production."
- **Types disappear at run time**: "Checked at compile time, erased at run time."
- **tsconfig.json and strict mode**: "New project? strict: true."
- **Where TypeScript runs in the cloud**: "Types are contracts the compiler enforces."

## 02 · Basic Types & Inference

> ★ "Let TypeScript infer; annotate the edges."

| Command | What it does |
|---|---|
| `let n: number = 1` | annotated |
| `let n = 1` | inferred number |
| `const e = "prod"` | literal type "prod" |
| `"dev" \| "prod"` | union of literals |
| `unknown + typeof` | safe any |
| `x ?? fallback` | default for null/undefined |
| `x?.y` | optional chaining |

**Memory hooks:**

- **string, number, boolean**: "name: type = value."
- **Type inference**: "Value in, type inferred."
- **Literal types with const**: "const narrows to the exact value."
- **any vs unknown**: "any trusts blindly; unknown checks first."
- **null and undefined**: "Maybe missing? | undefined, then ?? a default."

## 03 · Functions

> ★ "Type the inputs and the output; tsc checks every caller."

| Command | What it does |
|---|---|
| `function f(a: T): R {}` | typed function |
| `b?: T` | optional param |
| `b: T = v` | default param |
| `(x: T) => R` | function type |
| `arr.filter(x => …)` | callback, inferred x |
| `: void · : never` | no value · never returns |

**Memory hooks:**

- **Parameter and return types**: "Inputs typed, output typed."
- **Optional and default parameters**: "? = may be missing; = value = has a fallback."
- **Arrow functions and function types**: "(params) => returnType."
- **Callbacks**: "Pass the function, not the result."
- **void and never**: "void: no value back. never: no way back."

## 04 · Arrays, Tuples & Readonly

> ★ "T[] for lists, [A, B] for pairs, readonly for safety."

| Command | What it does |
|---|---|
| `const a: T[] = []` | typed array |
| `arr.map(x => …)` | transform, new type |
| `[string, number]` | tuple |
| `const [a, b] = t` | destructure |
| `readonly T[]` | no mutation |
| `as const` | frozen literals |
| `(typeof A)[number]` | union from list |

**Memory hooks:**

- **Typed arrays**: "Every item, same type."
- **map, filter, reduce**: "filter keeps, map transforms, reduce combines."
- **Tuples**: "[A, B]: position decides the type."
- **readonly arrays**: "Promise not to mutate: readonly."
- **as const for config**: "as const + typeof X[number] = union from a list."

## 05 · Object Types & Type Aliases

> ★ "Describe the shape once, check it everywhere."

| Command | What it does |
|---|---|
| `type T = { a: string }` | object type alias |
| `b?: number` | optional |
| `readonly id: string` | no reassignment |
| `Record<string, number>` | dictionary |
| `{ [k: string]: V }` | index signature |
| `Object.entries(o)` | loop key/value |

**Memory hooks:**

- **Object types and aliases**: "type Name = { field: Type }."
- **Optional and readonly properties**: "? may be missing; readonly can't be reassigned."
- **Excess property checks**: "Unknown key in a literal? Probably a typo."
- **Record and index signatures**: "Record for lookups."
- **Nested types and structural typing**: "Same shape, same type."

## 06 · Interfaces

> ★ "interface = a named contract that can be extended."

| Command | What it does |
|---|---|
| `interface I { a: string }` | declare |
| `interface B extends A` | extend |
| `type C = A & B` | intersection |
| `m(): string` | method signature |
| `"Allow" \| "Deny"` | literal union field |
| `class X implements I` | class contract (Lesson 9) |

**Memory hooks:**

- **Declaring an interface**: "interface: properties + method signatures."
- **Extending interfaces**: "extends = everything from the parent, plus more."
- **Modeling an IAM policy**: "Effect is "Allow" | "Deny", nothing else."
- **Declaration merging**: "Same interface name twice = merged."
- **type or interface?**: "Objects to extend: interface. Unions and the rest: type."

## 07 · Unions & Narrowing

> ★ "Union widens what's allowed; checks narrow what's known."

| Command | What it does |
|---|---|
| `A \| B` | union |
| `typeof x === "string"` | narrow primitive |
| `"key" in obj` | narrow by property |
| `Array.isArray(x)` | narrow to array |
| `(x): x is T` | type predicate |
| `x as T` | unchecked assertion (avoid) |

**Memory hooks:**

- **Union types**: "Union: only what all members share."
- **Narrowing with typeof**: "typeof check → narrowed type inside the block."
- **Truthiness, equality and in**: "if (x), ===, in, Array.isArray all narrow."
- **Type predicates**: "returns x is T → caller gets T."
- **as is not a check**: "Narrow, don't assert."

## 08 · Discriminated Unions & never

> ★ "Tag every variant with kind; switch on kind; never forget a case."

| Command | What it does |
|---|---|
| `{ kind: "a"; … } \| { kind: "b"; … }` | discriminated union |
| `switch (x.kind)` | narrow by tag |
| `{ ok: true; value } \| { ok: false; error }` | Result |
| `const n: never = x` | exhaustive check |
| `Extract<U, { kind: K }>` | pick a variant |
| `[K in U["kind"]]` | handler map |

**Memory hooks:**

- **Tag each variant**: "kind tells you which shape you have."
- **switch narrows**: "case "x": → only x's fields."
- **Result types: ok or error**: "Check ok before using value."
- **Exhaustive checks with never**: "default: const x: never = e" makes missing cases compile errors.
- **Routing events**: "One handler per kind, checked by the compiler."

## 09 · Classes

> ★ "A class = shape + behavior + rules about who can touch what."

| Command | What it does |
|---|---|
| `class C { x: T; constructor() {} }` | class |
| `constructor(private readonly x: T)` | parameter property |
| `#secret` | runtime-private |
| `class C implements I` | interface contract |
| `class B extends A { override m() {} }` | inheritance |
| `abstract class A` | template class |

**Memory hooks:**

- **Fields, constructor, methods**: "new Class(args) → an instance with fields + methods."
- **Parameter properties**: "Modifier in the constructor = field for free."
- **private, protected and #private**: "private: compile-time. #private: runtime-enforced."
- **implements an interface**: "implements = the compiler checks your promise."
- **extends and abstract**: "extends + super() + override."

## 10 · Generics

> ★ "Generics = functions over types: write once, stay precise."

| Command | What it does |
|---|---|
| `function f<T>(x: T): T` | generic function |
| `<T extends { id: string }>` | constraint |
| `keyof T` | property-name union |
| `T[K]` | property type |
| `type R<T, E = string>` | generic type + default |
| `class C<V>` | generic class |

**Memory hooks:**

- **Your first generic function**: "Type in, same type out."
- **Constraints: T extends …**: "extends = minimum requirements for T."
- **keyof and K extends keyof T**: "K extends keyof T → T[K] is that property's type."
- **Generic types**: "Result, Cache, Promise: containers with a type slot."
- **Paginating any AWS list call**: "One paginator for every list API."

## 11 · Utility & Mapped Types

> ★ "Derive types from types; don't copy-paste them."

| Command | What it does |
|---|---|
| `Partial<T> · Required<T>` | all optional / required |
| `Pick<T, "a" \| "b">` | keep fields |
| `Omit<T, "secret">` | drop fields |
| `Readonly<T> · Record<K, V>` | freeze / lookup |
| `ReturnType<typeof f>` | output type |
| `{ [K in keyof T]: … }` | mapped type |
| `x satisfies T` | check, keep precise |

**Memory hooks:**

- **Partial and Required**: "Defaults + Partial overrides = full config."
- **Pick and Omit**: "Omit secrets from public types."
- **Readonly and Record**: "Record: one entry per member, guaranteed."
- **ReturnType, Parameters, typeof**: "typeof + ReturnType: let code define the type."
- **Mapped types and satisfies**: "[K in keyof T] to transform; satisfies to check without losing detail."

## 12 · Errors, unknown & Type Guards

> ★ "catch gives unknown; narrow before you trust it."

| Command | What it does |
|---|---|
| `catch (e) { … }` | e: unknown |
| `e instanceof Error` | narrow |
| `class XError extends Error` | custom error |
| `asserts x is T` | assertion fn |
| `retry throttling only` | error policy |
| `redact(msg)` | no secrets in logs |

**Memory hooks:**

- **catch gives you unknown**: "e is unknown until proven Error."
- **Custom error classes**: "class XError extends Error, then instanceof."
- **Retry only what is retryable**: "Retry throttling, never AccessDenied."
- **Assertion functions**: "asserts x is T: throw or narrow."
- **Never log secrets in errors**: "Errors are logs; logs are public-ish."

## 13 · Async TypeScript

> ★ "async returns Promise; await gives you T."

| Command | What it does |
|---|---|
| `async function f(): Promise<T>` | async function |
| `const v = await p` | unwrap |
| `await Promise.all([a, b])` | parallel, typed tuple |
| `Promise.allSettled` | partial results |
| `Promise.race([p, timeout])` | timeout |
| `retry<T>(fn, attempts)` | backoff helper |

**Memory hooks:**

- **Promise<T> and async/await**: "No await, no value."
- **Sequential vs parallel**: "Independent calls? Promise.all."
- **When some calls fail**: "Partial results OK? allSettled."
- **Timeouts**: "Every network call deserves a timeout."
- **Retry with exponential backoff**: "Back off exponentially, give up eventually."

## 14 · Validating Untrusted Data

> ★ "Untrusted in → unknown → validate → typed."

| Command | What it does |
|---|---|
| `const d: unknown = JSON.parse(s)` | never any |
| `(x): x is T` | type guard |
| `{ ok: true; value } \| { ok: false; errors }` | parse result |
| `allow-list fields` | drop extras |
| `string & { __brand: "X" }` | branded type |
| `z.infer<typeof Schema>` | Zod: schema → type |

**Memory hooks:**

- **JSON.parse returns any**: "const data: unknown = JSON.parse(body)."
- **Write a validator**: "Parse, don't validate: return a NEW typed object."
- **Schema libraries**: "Schema = runtime check + static type, from one definition."
- **Branded types**: "Brand it after checking; require the brand later."
- **Validating LLM tool arguments**: "LLM output = user input. Validate it."

## 15 · Typed IAM Policy Evaluator

> ★ "Deny wins. No Allow means no. Wildcards are risky."

| Command | What it does |
|---|---|
| `Effect: "Allow" \| "Deny"` | literal union |
| `list(v: string \| string[])` | normalize |
| `wildcard → regex (escape first)` | IAM matching |
| `Deny → Allow → ImplicitDeny` | evaluation order |
| `lint: "*", svc:*, PassRole` | least privilege checks |
| `aws iam simulate-principal-policy` | real simulator |

**Memory hooks:**

- **Model the policy**: "Normalize string | string[] to string[] once."
- **Wildcard matching**: "Escape, then * → .*, ? → ."
- **Evaluate: explicit deny wins**: "Deny > Allow > (default) Deny."
- **Lint for least privilege**: "Every * in an Allow deserves a second look."
- **A typed report**: "Decisions + findings = an actionable audit."

## 16 · Capstone: Typed AI Agent Tool Loop

> ★ "Model proposes, code validates, policy decides, tools execute, everything is logged."

| Command | What it does |
|---|---|
| `type Reply = text \| tool_call` | model reply union |
| `Tool<A, R> { parse, run }` | typed tool |
| `for (step < maxSteps)` | bounded loop |
| `parse(args) before run` | validate |
| `destructive → approval` | guardrail |
| `audit.push({…})` | log every decision |

**Memory hooks:**

- **Typed messages**: "Message = user | assistant text | tool_call | tool_result."
- **A generic tool registry**: "Tool: describe, parse, run."
- **The agent loop**: "Loop until text, or until max steps."
- **Guardrails**: "Destructive = approval + never prod + logged."
- **Full run with an audit log**: "If it isn't logged, it didn't happen (safely)."

