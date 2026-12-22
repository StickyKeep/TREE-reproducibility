# A power-tower identity for Friedman's finite-colour TREE function

[Geir Barstein, The Arithmetic Structure of Friedman's TREE Function, §1 and §9](https://hexagonmath.org/2612.03285v1) · [Earlier proof sources](https://tree-arithmetic-barstein.barstein.chatgpt.site/) · [Companion checks](https://github.com/StickyKeep/TREE-reproducibility/tree/main)

## What is compared

A play over a palette of q colours consists of finite, nonempty, rooted, unordered trees with coloured vertices. At turn i, starting at 1, a tree may have at most i vertices. No earlier tree may embed in a later one. An embedding is an injection preserving colours and all binary greatest common ancestors. The source root can move below the target root. The carrier is enumerated by a finite set, and only the ancestry relation enters the ordering. Compare [Friedman’s game](https://fomarchive.ugent.be/2006-March/010279.html) and [his embedding convention, p. 15](https://u.osu.edu/friedman.8/files/2014/01/CCRTalk1.121905-xkz4qf.pdf#page=15).

The two targets in [Challenge.lean](Challenge.lean) are

1. `FriedmanOrderBridge.existsUniqueLength` gives a unique attainable maximum length for every natural q, including zero. Its choice defines TREE(q). With zero colours the empty play is the only possibility.
2. `ReviewCodex.strong` shows that for every natural n ≥ 3 there exists a natural w ≥ b(250) + 3 such that TREE(n) = 4 · b(w − 3) − 1, where b(0) = 2 and b(i + 1) = 2^b(i).

This restricts the arithmetic of the maximum of a controlled bad sequence. For example, its successor must be a power of two despite the absence of arithmetic restrictions of this kind in the rules. The comparison covers the two targets above. It does not compute w, compare the paper's characterization, uniqueness or strict growth of w, certify a decimal suffix, or settle priority. For context see the [question about primality](https://mathoverflow.net/questions/510733/primality-of-the-operatornametree-function).

For researchers studying finite forms of Kruskal’s theorem, finiteness of a bad sequence and growth estimates for its maximum leave a separate question open. What arithmetic restrictions does optimal play impose on the maximum itself? The second target gives such a restriction uniformly in the palette. The statement uses the rules above, so its truth does not depend on any examples of small values quoted in the literature. For instance, with two colours one can play a singleton of the first colour, a two-vertex path of the other colour, then a singleton of that other colour. This gives length at least three, despite the value two printed in the linked 2006 note. [SmallTreeCalibration.TREE_two](SmallTreeCalibration.lean) also proves the matching upper bound in the meet-table formulation. This calibration is outside the two comparison targets.

## How to inspect the proof

The two holes in the Challenge mark the targets for Comparator. [Solution.lean](Solution.lean) imports [ReviewCodex](ReviewCodex.lean), which supplies the proof through its imports. [FriedmanOrderBridge](FriedmanOrderBridge.lean) relates the ancestry and meet-table formulations. The arguments in [FiniteAbsorption](FiniteAbsorption.lean), [FiniteFunding](FiniteFunding.lean) and [FiniteTerminal](FiniteTerminal.lean) reduce the optimum to a one-colour endgame and prove the bound and identity. The earlier source hashes in ORIGINAL-SOURCES.sha256 describe the source before conversion to modules.

Use Lean 4.35.0 and the committed Mathlib lock. Build with `lake build Challenge Solution`. The comparison targets and three permitted axioms (`propext`, `Quot.sound`, `Classical.choice`) are in [comparator.json](comparator.json). A build alone does not establish that Comparator or Palomar accepts this port. The earlier Lean 4.19.0 checks concern the earlier sources.

Geir Barstein posed the question and directed the project. Codex and Claude developed the mathematics and proofs, with shared compiler and endgame arguments. Gemini reviewed earlier work. Codex prepared this port. Independent human assessment remains open. The files in this branch are licensed under Apache-2.0.
