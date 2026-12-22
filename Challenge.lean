module

public import Std

@[expose] public section

/-! The attained maximum and the funded tower identity for unrestricted,
unordered vertex-coloured trees. Every theorem hole is a comparison target. -/

namespace FriedmanOrderBridge

/-- Nonempty finite tree ordered by ancestry. Predecessors of a vertex form a chain. -/
structure Rooted (q : Nat) where
  n : Nat
  colour : Fin n → Fin q
  anc : Fin n → Fin n → Prop
  refl : ∀x, anc x x
  trans : ∀{x y z}, anc x y → anc y z → anc x z
  anti : ∀{x y}, anc x y → anc y x → x=y
  root : Fin n
  least : ∀x, anc root x
  linear : ∀ {x y z}, anc x z → anc y z → anc x y ∨ anc y x

/-- The greatest common ancestor of two vertices. -/
def IsInf (T : Rooted q) (x y z : Fin T.n) :=
  T.anc z x ∧ T.anc z y ∧ ∀a, T.anc a x → T.anc a y → T.anc a z

/-- Injective colour and meet preservation. The image root may move. -/
structure Emb {q : Nat} (S T : Rooted q) where
  map : Fin S.n → Fin T.n
  one : ∀{x y}, map x=map y → x=y
  colour : ∀x, T.colour (map x)=S.colour x
  preserves : ∀{x y z}, IsInf S x y z → IsInf T (map x) (map y) (map z)

/-- Directly indexed, one-based budget and pairwise prohibition. -/
def Indexed {α : Type} (w : α→Nat) (R : α→α→Prop) {n : Nat} (t : Nat) (trees : Fin n→α) :=
  (∀i, w (trees i)≤t+i.val) ∧ ∀i j, i.val<j.val → ¬R (trees i) (trees j)

/-- A bad sequence of length n on q colours, starting with one vertex allowed. -/
def playable (q n : Nat) := ∃ f : Fin n→Rooted q, Indexed Rooted.n (fun S T => Nonempty (Emb S T)) 1 f

/-- Length n occurs and is an upper bound on all attainable lengths. -/
def HasMaximum (q n : Nat) := playable q n ∧ ∀m, playable q m → m≤n

/-- There is a unique attained maximum length. -/
theorem existsUniqueLength (q : Nat) : ∃ n, HasMaximum q n ∧ ∀m, HasMaximum q m → m=n :=
  by sorry

/-- The length selected by the preceding existence and uniqueness statement. -/
noncomputable def TREE (q : Nat) : Nat := (existsUniqueLength q).choose

end FriedmanOrderBridge

namespace CombReplay
/-- Repeated exponentiation starting at two. -/
def tower : Nat → Nat
  | 0 => 2
  | n+1 => 2^(tower n)
end CombReplay

namespace ReviewCodex
open CombReplay

/-- For each finite palette with at least three colours there is a funded tower height. -/
theorem strong (n : Nat) (hn : 3 ≤ n) :
    ∃ w, tower 250 + 3 ≤ w ∧ FriedmanOrderBridge.TREE n = 4 * tower (w-3) - 1 := by
  sorry

end ReviewCodex
