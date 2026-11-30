# 🟦 TypeScript Explorer: TypeScript for Cloud, Security & AI Agents

An interactive, step-by-step **TypeScript** course for people heading into **Cloud Engineering, Cloud Security and AI Automation**. The examples come from CloudOps PH, the same fictional company as the other Explorer courses: EC2 fleets, S3 buckets, IAM policies, CloudTrail-style alerts, Lambda configs and AI agent tool calls. You finish by building a **typed IAM policy evaluator** and a **typed AI agent tool loop** with guardrails and an audit log.

Every lesson has an **animated diagram** (type-checker views that compare a value with a type field by field, typed variable boxes, and data-flow graphs), a **terminal view** with real `tsc` and `node` output, an **execution-flow log**, **analogies**, **memory hooks**, **trigger words**, a **quiz** with "why not the others" explanations, and a **challenge you solve by writing TypeScript**.

> Created by **Raul** ([@rmctech-ai](https://github.com/rmctech-ai)) · on the path to Cloud Security.
> Part of the Explorer series on the [Cloud Learning Hub](https://rmctech-ai.github.io/).
> Topic order follows Boot.dev's TypeScript material, extended with cloud, security and AI-agent lessons. All text and examples are original.

![Type checker diagram](docs/screenshots/shape.png)

---

## 📘 HOW IT WORKS

**Where it fits:** AI Automation lane, step 5 of the [post-CCP study roadmap](https://rmctech-ai.github.io/roadmap.html).

| | |
|---|---|
| **The lab** | **Playground**: the real TypeScript compiler in strict mode. Errors print in tsc's format (`main.ts(3,5): error TS2322`); with no errors, the code runs. |
| **What you type** | TypeScript code. |
| **Course tip** | Read the error code first; the same codes show up in VS Code. |
| **Then do it for real** | Write one CDK stack and one n8n Code node. |

Everything runs in your browser. Nothing touches a real AWS account, so break things freely.

**The study loop (60–90 min per lesson)**

1. Read the overview and the "why" (5 min). Say where you'd use it at work.
2. Walk the 5 steps with the **Diagram** tab open (20 min). Write down each Memory Hook.
3. Retype the commands or code in the lab. Don't copy-paste (15 min).
4. Take the quiz (5 min). Reread the step behind every wrong answer.
5. Do the ⚑ challenge **without the hint** (15–30 min). Hint only after 15 minutes stuck.
6. Log it (5 min): one line in your learning log with what you built and what surprised you.

Progress and XP live in this browser's local storage, so study on one browser profile. Sunday: reread the Cheat Sheet and redo one old challenge with no hints.

---

## ▶ Run it

No build step. Plain HTML/CSS/JS.

```bash
python3 -m http.server 8000     # then open http://localhost:8000
```

Live: **https://rmctech-ai.github.io/TypeScript-Explorer/**

**The Playground runs the real TypeScript 6 compiler in your browser.** Each RUN type-checks your code exactly like `tsc` with `strict: true` (same options as the lessons' `tsconfig.json`) and prints errors in tsc's own format, `main.ts(3,5): error TS2322: …`. If there are no type errors it runs the code, and `console.log` output is formatted the way Node.js formats it. Top-level `await`, Promises and timers work. The compiler (about 1.4 MB compressed) loads the first time you press RUN.

---

## 📚 The 16 lessons

| # | Lesson | Group | Challenge |
|---|---|---|---|
| 01 | Meet TypeScript: types, `tsc`, errors before run time, `strict` | Basics | Fix a port typed as a string |
| 02 | Basic Types & Inference: literals, `any` vs `unknown`, `null`, `??` | Basics | Defaults with `??` |
| 03 | Functions: typed params and returns, optional/default, function types, `void`/`never` | Basics | Typed cost function |
| 04 | Arrays, Tuples & Readonly: `map/filter/reduce`, tuples, `as const` | Basics | Prod cost total |
| 05 | Object Types & Type Aliases: optional, readonly, excess property checks, `Record` | Shapes | Fix a mistyped config |
| 06 | Interfaces: `extends`, merging, modeling an IAM policy | Shapes | SecureBucket interface |
| 07 | Unions & Narrowing: `typeof`, `in`, `Array.isArray`, type predicates, why `as` is unsafe | Shapes | `string \| string[]` to list |
| 08 | Discriminated Unions & `never`: events, Result types, exhaustive checks | Shapes | Handle the missing alert |
| 09 | Classes: parameter properties, `private` vs `#private`, `implements`, CDK-style `extends` | Build | Runtime-private counter |
| 10 | Generics: constraints, `keyof`, `Result<T>`, TTL cache, AWS-style paginator | Build | Generic `last<T>` |
| 11 | Utility & Mapped Types: `Partial`, `Pick`, `Omit`, `Record`, `ReturnType`, `satisfies` | Build | Redact a secret with `Omit` |
| 12 | Errors, `unknown` & Type Guards: custom errors, retry policy, `asserts`, safe logging | Build | Narrow a caught error |
| 13 | Async TypeScript: `Promise<T>`, `Promise.all/allSettled`, timeouts, backoff | Cloud | Parallel health checks |
| 14 | Validating Untrusted Data: `JSON.parse` is `any`, validators, branded types, LLM tool args | Security | Port validator |
| 15 | Typed IAM Policy Evaluator: wildcards, explicit deny wins, least-privilege linter | Security | Deny > Allow > implicit deny |
| 16 | Capstone: Typed AI Agent Tool Loop with guardrails and an audit log | AI | Block prod in the guard |

80 steps · 64 quiz questions · 16 challenges · 93 runnable examples.

![Playground](docs/screenshots/playground.png)

---

## ✅ Checked against real TypeScript and Node.js

Every example and every challenge solution is run **twice**: once with the real toolchain (`tsc` from TypeScript 6 with the same `tsconfig.json`, then `node main.js` on Node.js 22) and once with the in-browser engine. The outputs, error messages and exit codes must match exactly. The outputs you see in the lessons come from the real toolchain.

```bash
node tools/verify.js              # 93 examples + 16 challenges: real tsc + node vs the browser engine
node tools/validate.js            # lesson data structure checks
node tools/build-cheatsheet.js    # regenerate CHEATSHEET.md
node tools/engine.js 'const n: number = "x"'   # run anything through the browser engine from a terminal
node tools/real.js   'console.log([1, 2])'     # the same through real tsc + node
```

How it works: [`js/tsrun.js`](js/tsrun.js) builds a TypeScript `Program` in memory (with the ES2023 standard library declarations from [`assets/tslib.js`](assets/tslib.js)) and runs it with the official compiler in [`assets/typescript.js`](assets/typescript.js) (TypeScript 6.0.3, Apache-2.0, whitespace-minified). It also contains a port of Node's `util.inspect` rules, so arrays, objects, Maps and class instances print the way they do in Node. No AWS credentials, network calls or real LLM APIs are involved: cloud and AI examples use local, deterministic stand-ins.

## 🧠 Study tools

Cheat sheet ([CHEATSHEET.md](CHEATSHEET.md)) · spaced-repetition Review deck (shared with all Explorer courses) · Flashcards · XP and levels · dark theme by default, light theme toggle.

![IAM policy evaluator](docs/screenshots/iam.png)

## License

MIT © 2026 Raul (rmctech-ai). `assets/typescript.js` and `assets/tslib.js` are from the TypeScript project, © Microsoft Corp., Apache License 2.0.
