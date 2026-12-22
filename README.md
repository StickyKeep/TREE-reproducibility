# Reproducing the arithmetic claims about Friedman's TREE function

Geir Barstein · Companion guide to the two December 2026 Hexagon preprints, version 1

The preprints propose a formula for the maximum length of a legal TREE play. Write `b[0] = 2` and `b[i+1] = 2^b[i]`. For every finite palette of size `n >= 3`, the first paper gives `TREE(n) = 4*b[h(n)-3] - 1` with `h(n) >= b[250]+3`. The numerical value of `h(3)` remains unknown. Independent human mathematical review is open.

## Run the arithmetic checks offline

With a recent Node.js installation, run this command from the repository root. It needs no third-party packages.

```sh
node check-arithmetic.js
```

The script recomputes the published 100-digit suffix, including the last 20 digits `94460301413731794943`. It verifies by trial division that 38,704,130,033 is prime and checks the two period chains in the second paper to establish exact multiplicity one in `4*b[i]+7` for `i >= 15`. This sufficient threshold comes from the chain lengths. Applying the output to TREE requires the mathematical identity and height bound above. The script does not evaluate TREE, run Lean, or verify the entire window of shifts.

## Get the original proof sources

```sh
python3 fetch-archives.py
```

This standard-library utility downloads exactly two ZIPs to `./archives`, with no extraction or execution. Use `--output PATH` to change the directory. The utility checks the SHA-256 digest of each file before saving and verifies existing files without overwriting them. It needs a filesystem supporting hard links. If a digest differs, retain the file for inspection and check the source before proceeding. Direct links are below.

| Paper | Original files |
| --- | --- |
| [The Arithmetic Structure of Friedman's TREE Function](https://hexagonmath.org/2612.03285v1) · 17 December | [Lean and Python companion](https://tree-arithmetic-barstein.barstein.chatgpt.site/TREE-Lean.zip) · [LaTeX source](https://tree-arithmetic-barstein.barstein.chatgpt.site/TREE-LaTeX.zip) |
| [A prime divisor of TREE(n) + 8 and 95 consecutive composites](https://hexagonmath.org/2612.04253v1) · 19 December | [Lean reproducibility package](https://tree-shifts-barstein.barstein.chatgpt.site/tree-shifts-lean-v1.zip) · [Hexagon source and certificates](https://hexagonmath.org/src/2612.04253v1/files) |

The first SHA-256 below comes from the saved companion file. The second is printed on [page 7 of the second paper](https://hexagonmath.org/pdf/2612.04253v1#page=7).

```text
98c4356f588fc19410d8c2b7b73f00662cb8d592b4a86d3055f067ecbd73a8b1  TREE-Lean.zip
4b397d187a84c26c8a477f563d66f0a4211304057acb335e14319ac83c30f540  tree-shifts-lean-v1.zip
```

## First paper · review the definition and proof

Section 2 specifies a rooted, unordered tree game. An embedding may move the root. It must preserve colours and binary meets. The size budget is at most i vertices on turn i. Compare those rules with `FriedmanOrderBridge.Rooted`, `Emb`, `spectrum` and `maximumIff`. Section 9 and the companion's `claim-map.tsv` trace the argument to `TREEn.friedman` and the decimal statements.

Extract the first companion into a fresh directory. From the directory containing `check.py`, use Python 3 and the pinned Lean 4.19.0 toolchain. Network access is needed for uncached dependencies.

```sh
python3 -B check.py
unzip Uppercase-TREE-proof.zip
cd Uppercase-TREE-1.0.0-rc1
lake exe cache get
lake build TreeResults
lake env lean src/TreeResults.lean
```

The Python check verifies source hashes, matches 147 selected declarations to source ranges and recomputes the common suffix under the tower hypothesis. Lean separately checks the formal proof. After all build steps succeed, run `lake env lean controls/ChangedBoundary.lean`. This negative control should fail with the intended type mismatch at the changed suffix boundary. A missing dependency or import error is inconclusive.

The original project lists Git snapshot `9ee5e48e06eb868be19577b70ce8b858c5b86f43` and SHA-256 `7a8d4ee88b2e283c991f480ce075fff0fd23c32e06f92b641927198b43bf142a` for the inner ZIP.

## Second paper · inspect the divisors

The second paper uses the first paper's tower characterization. Extract the second companion separately and follow its README for `AuditShifts.lean` and `EightFurther.lean`. In the separate Hexagon manuscript source, run `python3 -B check.py` in `anc/` to check the computational certificates.

The paper reports compositeness for 197 of 201 shifts between −100 and +100 inclusive. The four unresolved offsets are −74, −64, −52 and +44. A search that fails to find a divisor gives no primality certificate. The extent of the numerical search, minimality of factors and historical priority require separate review.

## Credit and licensing

Geir Barstein ([ORCID](https://orcid.org/0009-0006-9673-0797)) directed the work. OpenAI Codex and Anthropic Claude developed the first paper's mathematical arguments and proof sources. Google Gemini reviewed earlier versions. The second paper credits Codex for the extended search, mathematical arguments and formalization. The Hexagon records give the full provenance of each preprint.

This repository's guide and standalone utilities were prepared with AI and are distributed under the [MIT license](LICENSE). The two linked preprints are [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The first paper's original Lean and Python sources are licensed under Apache 2.0. The external packages and their dependencies retain their own terms. Please cite the two versioned Hexagon records for the mathematical claims.
