// Central content model for the Discrete Structures & Graph Theory learning hub.
// All seven modules of the B.E. CSE-DS syllabus (Mumbai University NEP 2020) are
// represented here. Every topic carries a `widget` key that the ModuleView uses
// to render a dedicated interactive section for that concept.

export interface Topic {
  id: string;
  title: string;
  summary: string;
  details: string[];
  example?: string;
  formula?: string;
  /** Registry key — see src/components/learn/widgets/registry.tsx */
  widget?: string;
}

export interface QuizQuestion {
  q: string;
  options: string[];
  answer: number; // index
  explain: string;
}

export interface ImportantQuestion {
  q: string;
  marks: number;     // typically 5, 7, or 10
  module: string;    // e.g. "Module I"
  tags: string[];    // e.g. ["proof", "set theory"]
}

export interface Module {
  id: string;
  index: string;       // "0", "I", "II", ...
  title: string;
  tagline: string;
  hours: number;
  co: string;          // CO mapping
  color: string;       // tailwind gradient classes
  accent: string;      // tailwind text color class
  border: string;      // tailwind border color class
  chip: string;        // tailwind chip bg/text classes
  overview: string;
  topics: Topic[];
  selfLearning: string[];
  quiz: QuizQuestion[];
  importantQuestions: ImportantQuestion[];
}

export const COURSE_META = {
  title: "Discrete Structures & Graph Theory",
  subtitle: "B.E. CSE-DS — Mumbai University NEP 2020 Scheme",
  totalModules: 7,
  totalHours: 39,
  totalCOs: 6,
  books: [
    "Susanna S. Epp — Discrete Mathematics with Applications (5e, Cengage)",
    "Ralph P. Grimaldi — Discrete & Combinatorial Mathematics (5e, Pearson)",
    "Edgar Goodaire & Michael Parmenter — Discrete Mathematics & Graph Theory (3e, Pearson)",
  ],
};

export const MODULES: Module[] = [
  // ─────────────────────────── MODULE 0 ───────────────────────────
  {
    id: "m0",
    index: "0",
    title: "Prerequisites",
    tagline: "The foundations you should already bring to the table.",
    hours: 1,
    co: "—",
    color: "from-slate-400/30 to-slate-500/10",
    accent: "text-slate-600",
    border: "border-slate-200",
    chip: "bg-slate-100 text-slate-700",
    overview:
      "A one-hour refresher that sets the stage. You will revisit elementary set theory, logical operators and truth tables, the Cartesian product, basic function types, the fundamental counting principle, permutations and combinations, and the very first idea of a graph. Everything in Modules I–VI builds on this vocabulary, so make sure each term below feels comfortable before moving on.",
    topics: [
      {
        id: "p1",
        title: "Basic Set Theory",
        summary: "Sets, elements, subsets, cardinality, the empty and universal sets.",
        details: [
          "A set is an unordered collection of distinct objects called elements. We write a ∈ A to mean a is an element of A.",
          "The empty set ∅ has no elements; the universal set U contains every element under discussion.",
          "A set B is a subset of A (B ⊆ A) when every element of B also belongs to A. B is a proper subset (B ⊂ A) when B ⊆ A and B ≠ A.",
          "The cardinality |A| is the number of elements in A. For finite sets this is just a count; for infinite sets it leads to the surprising idea that some infinities are larger than others.",
        ],
        example: "If A = {2, 4, 6, 8} and B = {2, 6}, then B ⊆ A, |A| = 4, and A is a proper subset of the even integers.",
        widget: "set-builder",
      },
      {
        id: "p2",
        title: "Logical Operators & Truth Tables",
        summary: "AND, OR, NOT, IMPLIES, IFF and their truth-functional behaviour.",
        details: [
          "A proposition is a statement that is either true (T) or false (F), but not both. Compound propositions are built with the connectives ¬ (not), ∧ (and), ∨ (or), → (implies), ↔ (if and only if).",
          "p → q is false only when p is true and q is false. The contrapositive ¬q → ¬p is logically equivalent to p → q.",
          "A truth table lists every combination of input truth values and the resulting output of the compound proposition.",
          "Two propositions are logically equivalent (≡) when their truth tables match in every row.",
        ],
        example: "De Morgan's laws: ¬(p ∧ q) ≡ ¬p ∨ ¬q and ¬(p ∨ q) ≡ ¬p ∧ ¬q.",
        widget: "truth-table-mini",
      },
      {
        id: "p3",
        title: "Cartesian Product",
        summary: "Building ordered pairs from two sets: A × B.",
        details: [
          "The Cartesian product A × B is the set of all ordered pairs (a, b) with a ∈ A and b ∈ B.",
          "Order matters: A × B ≠ B × A in general. The cardinality is |A × B| = |A| · |B|.",
          "Repeated products give A × A = A², then A³, etc. — the foundation for relations and tuples.",
        ],
        example: "If A = {1, 2} and B = {x, y}, then A × B = {(1,x), (1,y), (2,x), (2,y)} with 4 elements.",
        widget: "cartesian-product",
      },
      {
        id: "p4",
        title: "Types of Functions",
        summary: "Injective, surjective and bijective — preview of Module III.",
        details: [
          "A function f : A → B maps every element of A to exactly one element of B.",
          "Injective (one-to-one): distinct inputs map to distinct outputs.",
          "Surjective (onto): every element of B is hit by at least one input from A.",
          "Bijective: both injective and surjective — exactly one input per output, so the function has an inverse.",
        ],
        example: "f : ℝ → ℝ, f(x) = x³ is bijective. f(x) = x² is neither injective (f(±2)=4) nor surjective (no negative outputs).",
        widget: "function-preview",
      },
      {
        id: "p5",
        title: "Fundamental Counting Principle, Permutations, Combinations",
        summary: "If task A has m outcomes and B has n, the pair has m × n outcomes.",
        details: [
          "The multiplication principle: if a procedure can be split into k stages with n₁, n₂, …, nₖ choices respectively, the total number of outcomes is n₁ · n₂ · … · nₖ.",
          "The addition principle: if the tasks are mutually exclusive alternatives, the count is n₁ + n₂ + … + nₖ.",
          "Permutations: ordered arrangements of r objects chosen from n — P(n, r) = n! / (n−r)!.",
          "Combinations: unordered selections of r from n — C(n, r) = n! / (r!(n−r)!).",
        ],
        example: "How many 4-digit PINs exist? 10 · 10 · 10 · 10 = 10,000.",
        widget: "counting-calculator",
      },
      {
        id: "p6",
        title: "Graph Basics",
        summary: "Vertices, edges, directed vs undirected — preview of Module VI.",
        details: [
          "A graph G = (V, E) consists of a vertex set V and an edge set E of unordered (or ordered, for digraphs) pairs of vertices.",
          "The degree of a vertex v, written deg(v), is the number of edges incident to it. In a directed graph we distinguish in-degree and out-degree.",
          "A loop connects a vertex to itself; multiple edges between the same pair give a multigraph.",
          "Simple graphs have no loops and no multiple edges.",
        ],
        example: "The triangle graph K₃ has V = {a, b, c} and E = {{a,b}, {b,c}, {c,a}}. Every vertex has degree 2.",
        widget: "graph-basics",
      },
    ],
    selfLearning: [
      "Brush up on elementary algebra and modular arithmetic.",
      "Recall prime factorisation — useful for number-theoretic counting.",
      "Practise drawing small graphs (3–5 vertices) by hand.",
    ],
    importantQuestions: [
      { q: "State the fundamental principle of counting and give two examples.", marks: 5, module: "Module 0", tags: ["counting"] },
      { q: "Differentiate between permutations and combinations with examples.", marks: 5, module: "Module 0", tags: ["counting"] },
      { q: "If |A|=4 and |B|=3, find |A×B|, |A∪B|, and |P(A)|.", marks: 5, module: "Module 0", tags: ["sets"] },
    ],
    quiz: [
      {
        q: "What is |A × B| when |A| = 3 and |B| = 4?",
        options: ["7", "12", "1", "34"],
        answer: 1,
        explain: "The Cartesian product has |A| · |B| = 3 · 4 = 12 ordered pairs.",
      },
      {
        q: "Which law says ¬(p ∧ q) ≡ ¬p ∨ ¬q?",
        options: ["Distributive", "De Morgan's", "Commutative", "Associative"],
        answer: 1,
        explain: "This is one of De Morgan's laws; the dual is ¬(p ∨ q) ≡ ¬p ∧ ¬q.",
      },
      {
        q: "P(5, 2) equals:",
        options: ["10", "20", "25", "32"],
        answer: 1,
        explain: "P(5, 2) = 5!/3! = 5·4 = 20 — order matters.",
      },
    ],
  },

  // ─────────────────────────── MODULE I ───────────────────────────
  {
    id: "m1",
    index: "I",
    title: "Crisp Set Theory & Logic",
    tagline: "The precise language mathematicians actually speak.",
    hours: 7,
    co: "CO1",
    color: "from-emerald-400/30 to-emerald-500/10",
    accent: "text-emerald-600",
    border: "border-emerald-200",
    chip: "bg-emerald-100 text-emerald-700",
    overview:
      "Module I upgrades the loose idea of a set and a statement into a precise formal system. You will learn the operations and laws of set theory, the propositional and predicate calculus with quantifiers, and the standard repertoire of mathematical proof techniques. By the end you can read and write short proofs confidently — the most transferable skill in computer science.",
    topics: [
      {
        id: "s1",
        title: "Sets, Subsets, Universal & Empty Sets",
        summary: "Building blocks of set theory with subset relations.",
        details: [
          "A set is an unordered collection of distinct objects. The empty set ∅ contains nothing; the universal set U contains everything under discussion.",
          "B ⊆ A means every element of B is also in A. B ⊂ A (proper subset) adds the requirement B ≠ A.",
          "The power set P(A) is the set of all subsets of A. |P(A)| = 2^|A|.",
          "Two sets are equal iff each is a subset of the other: A = B ⇔ A ⊆ B and B ⊆ A.",
        ],
        example: "If A = {1, 2}, then P(A) = {∅, {1}, {2}, {1, 2}} — 4 subsets.",
        widget: "set-hierarchy",
      },
      {
        id: "s2",
        title: "Set Operations",
        summary: "Union, intersection, difference, complement, symmetric difference.",
        details: [
          "Union: A ∪ B = {x : x ∈ A or x ∈ B}.",
          "Intersection: A ∩ B = {x : x ∈ A and x ∈ B}.",
          "Difference: A − B = {x : x ∈ A and x ∉ B}.",
          "Complement: Aᶜ = U − A, where U is the universal set.",
          "Symmetric difference: A △ B = (A − B) ∪ (B − A) — elements in exactly one of the sets.",
        ],
        example: "A = {1, 2, 3}, B = {2, 3, 4}. Then A ∪ B = {1, 2, 3, 4}, A ∩ B = {2, 3}, A − B = {1}, A △ B = {1, 4}.",
        widget: "venn",
      },
      {
        id: "s3",
        title: "Set Representation",
        summary: "Roster / tabular form, set-builder form, Venn diagrams, bit-vectors.",
        details: [
          "Roster form lists elements: A = {2, 4, 6, 8}.",
          "Set-builder form states a rule: A = {x ∈ ℕ : x is even and 2 ≤ x ≤ 8}.",
          "Venn diagrams picture sets as overlapping regions inside the universal set U.",
          "Computer representations: bit-vectors (one bit per element of U), hash sets, balanced trees — each with different trade-offs.",
        ],
        example: "The set of vowels can be written both as {a, e, i, o, u} and as {x : x is a vowel in the English alphabet}.",
        widget: "set-representation",
      },
      {
        id: "s4",
        title: "Laws of Set Theory",
        summary: "Idempotent, associative, commutative, distributive, De Morgan, identity, complement.",
        details: [
          "Idempotent: A ∪ A = A, A ∩ A = A.",
          "Commutative: A ∪ B = B ∪ A, A ∩ B = B ∩ A.",
          "Associative: (A ∪ B) ∪ C = A ∪ (B ∪ C), and similarly for ∩.",
          "Distributive: A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C), and the dual with ∪/∩ swapped.",
          "De Morgan: (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ, (A ∩ B)ᶜ = Aᶜ ∪ Bᶜ.",
          "Complement: A ∪ Aᶜ = U, A ∩ Aᶜ = ∅, (Aᶜ)ᶜ = A.",
        ],
        example: "Use De Morgan to simplify (A ∩ B)ᶜ ∪ C = (Aᶜ ∪ Bᶜ) ∪ C = Aᶜ ∪ Bᶜ ∪ C.",
        widget: "set-laws",
      },
      {
        id: "s5",
        title: "Propositional Logic",
        summary: "Well-formed formulas, precedence, tautology, contradiction, contingency.",
        details: [
          "A well-formed formula (wff) is built from propositional variables and connectives following grammar rules.",
          "Precedence (high → low): ¬, ∧, ∨, →, ↔.",
          "A tautology is always true (e.g. p ∨ ¬p); a contradiction is always false (e.g. p ∧ ¬p); otherwise the formula is a contingency.",
          "Logical equivalence ≡ means two formulas have identical truth tables.",
        ],
        example: "p → q ≡ ¬p ∨ q (the implication as a disjunction).",
        widget: "truth-table",
      },
      {
        id: "s6",
        title: "Predicate Logic & Quantifiers",
        summary: "Predicates, free/bound variables, ∀ and ∃, negation of quantifiers.",
        details: [
          "A predicate P(x) is a proposition whose truth depends on the value of x. The set of allowed x is the domain of discourse.",
          "Universal quantifier ∀: ∀x P(x) reads 'for every x, P(x) holds'.",
          "Existential quantifier ∃: ∃x P(x) reads 'there exists an x such that P(x) holds'.",
          "Negation rules: ¬(∀x P(x)) ≡ ∃x ¬P(x) and ¬(∃x P(x)) ≡ ∀x ¬P(x).",
        ],
        example: "'Every even integer > 2 is the sum of two primes' — Goldbach's conjecture — is ∀n∈ℕ, n>2 ∧ even(n) → ∃p,q prime, p+q=n.",
        widget: "quantifier-explorer",
      },
      {
        id: "s7",
        title: "Types of Mathematical Proof",
        summary: "Direct, contradiction, contraposition, cases, exhaustion, counterexample, induction.",
        details: [
          "Direct proof: chain implications from hypothesis P to conclusion Q.",
          "Proof by contraposition: prove ¬Q → ¬P, which is equivalent to P → Q.",
          "Proof by contradiction: assume ¬(P→Q) i.e. P ∧ ¬Q, derive an impossibility.",
          "Proof by cases: split the hypothesis into exhaustive cases and prove each.",
          "Proof by exhaustion: a special case of 'cases' where every case is checked literally (feasible only for small finite sets).",
          "Counterexample: a single example disproves a universal claim. Many attempted theorems die here.",
          "Mathematical induction: prove P(1), then prove P(k) → P(k+1). Strong induction uses P(1) ∧ … ∧ P(k) → P(k+1).",
        ],
        example: "Induction proof that 1+2+…+n = n(n+1)/2: base case n=1 gives 1=1. Inductive step assumes it for k and adds (k+1) to get (k+1)(k+2)/2.",
        widget: "proof-walker",
      },
    ],
    selfLearning: [
      "PROLOG / LISP programming to build a small expert system using propositional and predicate logic.",
      "Explore fuzzy sets and other non-classical logics (Łukasiewicz, intuitionistic).",
      "Try an automated theorem prover such as Z3 on small puzzles.",
    ],
    importantQuestions: [
      { q: "State and prove De Morgan's laws for sets using Venn diagrams.", marks: 5, module: "Module I", tags: ["sets", "proof"] },
      { q: "Prove that √2 is irrational using proof by contradiction.", marks: 7, module: "Module I", tags: ["proof"] },
      { q: "Show that p → q ≡ ¬p ∨ q ≡ ¬q → ¬p using truth tables.", marks: 5, module: "Module I", tags: ["logic"] },
      { q: "Prove by mathematical induction that 1 + 2 + … + n = n(n+1)/2 for all n ≥ 1.", marks: 5, module: "Module I", tags: ["induction"] },
      { q: "Write the negation of: ∀x ∃y (P(x,y) → Q(x,y)).", marks: 5, module: "Module I", tags: ["predicate"] },
      { q: "Prove the distributive law A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C).", marks: 7, module: "Module I", tags: ["sets"] },
      { q: "Using mathematical induction, prove that 1² + 2² + … + n² = n(n+1)(2n+1)/6.", marks: 7, module: "Module I", tags: ["induction"] },
      { q: "Distinguish between propositional and predicate logic with examples.", marks: 5, module: "Module I", tags: ["logic"] },
    ],
    quiz: [
      {
        q: "Which of the following is a tautology?",
        options: ["p ∧ ¬p", "p ∨ ¬p", "p ∧ q", "p → q"],
        answer: 1,
        explain: "p ∨ ¬p (the law of excluded middle) is always true.",
      },
      {
        q: "Negation of ∀x P(x) is:",
        options: ["∀x ¬P(x)", "∃x ¬P(x)", "∃x P(x)", "¬∀x P(x)"],
        answer: 1,
        explain: "Quantifier duality: ¬(∀x P(x)) ≡ ∃x ¬P(x).",
      },
      {
        q: "De Morgan's law for (A ∩ B)ᶜ is:",
        options: ["Aᶜ ∩ Bᶜ", "Aᶜ ∪ Bᶜ", "A ∪ B", "A − B"],
        answer: 1,
        explain: "(A ∩ B)ᶜ = Aᶜ ∪ Bᶜ — flip the operator and complement each set.",
      },
      {
        q: "The contrapositive of p → q is:",
        options: ["q → p", "¬p → ¬q", "¬q → ¬p", "p → ¬q"],
        answer: 2,
        explain: "p → q is logically equivalent to its contrapositive ¬q → ¬p.",
      },
    ],
  },

  // ─────────────────────────── MODULE II ───────────────────────────
  {
    id: "m2",
    index: "II",
    title: "Mathematical Relations",
    tagline: "When two sets meet, structure emerges.",
    hours: 8,
    co: "CO2",
    color: "from-amber-400/30 to-amber-500/10",
    accent: "text-amber-700",
    border: "border-amber-200",
    chip: "bg-amber-100 text-amber-700",
    overview:
      "A relation is a subset of a Cartesian product — the formal backbone of databases, equality, ordering, and graph connectivity. Module II covers representations and properties of binary relations, equivalence relations and classes, closures and Warshall's algorithm, and the elegant world of posets, lattices and Hasse diagrams.",
    topics: [
      {
        id: "r1",
        title: "Definition & Representation of Relations",
        summary: "Roster, set-builder, matrix and digraph forms.",
        details: [
          "We write a R b to mean (a, b) ∈ R. When A = B we call R a relation on A.",
          "Roster form: list the pairs. Set-builder form: state a rule such as R = {(a,b) : a | b} for divisibility.",
          "Matrix form: the 0/1 matrix M_R where M_R[i,j] = 1 iff (aᵢ, bⱼ) ∈ R.",
          "Digraph form: an arrow from a to b for each (a, b) ∈ R.",
        ],
        example: "On A = {1, 2, 3}, the relation ≤ has matrix [[1,0,0],[1,1,0],[1,1,1]] and digraph with arrows 2→1, 3→1, 3→2 plus self-loops.",
        widget: "relation-matrix",
      },
      {
        id: "r2",
        title: "Properties of Relations",
        summary: "Reflexive, symmetric, antisymmetric, transitive.",
        details: [
          "Reflexive: ∀a, (a, a) ∈ R. Every vertex has a self-loop.",
          "Irreflexive: ∀a, (a, a) ∉ R. No self-loops.",
          "Symmetric: (a, b) ∈ R ⇒ (b, a) ∈ R. Edges always come in mirrored pairs.",
          "Antisymmetric: (a, b) ∈ R and (b, a) ∈ R ⇒ a = b. At most one directed edge between two distinct vertices.",
          "Transitive: (a, b) ∈ R and (b, c) ∈ R ⇒ (a, c) ∈ R. Paths of length 2 imply shortcuts of length 1.",
        ],
        example: "Equality = is reflexive, symmetric, antisymmetric, and transitive. Strict < is irreflexive, asymmetric, and transitive.",
        widget: "relation-properties",
      },
      {
        id: "r3",
        title: "Equivalence Relations & Classes",
        summary: "Reflexive + symmetric + transitive partitions the set.",
        details: [
          "An equivalence relation ≡ is reflexive, symmetric and transitive.",
          "The equivalence class of a is [a] = {x : x ≡ a}. The classes partition A — they are disjoint and cover A.",
          "The number of equivalence classes is the index of the relation.",
          "Functions whose outputs depend only on the class of the input are called well-defined on the quotient set A/≡.",
        ],
        example: "Congruence mod 3 on ℤ has classes [0]={…,-3,0,3,…}, [1]={…,-2,1,4,…}, [2]={…,-1,2,5,…} — three classes partitioning ℤ.",
        widget: "equivalence-classes",
      },
      {
        id: "r4",
        title: "Closures of Relations",
        summary: "Smallest extension of R that adds a missing property.",
        details: [
          "Reflexive closure: add every (a, a) — union with the identity relation Δ.",
          "Symmetric closure: add the reverse of every pair — union with R⁻¹.",
          "Transitive closure: add (a, c) whenever a path a → … → c exists in the digraph of R.",
          "The transitive closure R⁺ = R ∪ R² ∪ R³ ∪ … (finite sum is enough on finite sets).",
          "Reflexive-transitive closure R* = Δ ∪ R⁺ — the reachability relation.",
        ],
        example: "If R = {(1,2), (2,3)} on {1,2,3}, the transitive closure is {(1,2),(2,3),(1,3)} — the missing shortcut 1→3 is added.",
        widget: "closure-visualiser",
      },
      {
        id: "r5",
        title: "Warshall's Algorithm",
        summary: "Compute the transitive closure in O(n³) with iterative intermediate-vertex updates.",
        details: [
          "Warshall's algorithm iteratively allows each vertex k to act as an intermediate hop.",
          "Update rule: for each k, then each i, then each j: M[i,j] ← M[i,j] ∨ (M[i,k] ∧ M[k,j]).",
          "After all k passes, M is the transitive closure matrix.",
          "Equivalent to matrix 'multiplication' over the Boolean semiring.",
        ],
        example: "If R = {(1,2),(2,3)} on {1,2,3}, after Warshall the matrix gains (1,3) — the new shortcut.",
        widget: "warshall-stepper",
      },
      {
        id: "r6",
        title: "Partial Order Relations & Posets",
        summary: "Reflexive + antisymmetric + transitive — a poset (P, ≼).",
        details: [
          "A partially ordered set (poset) is a set P with a relation ≼ that is reflexive, antisymmetric, and transitive.",
          "Two elements a, b are comparable if a ≼ b or b ≼ a. If every pair is comparable the order is total or linear.",
          "A chain is a subset in which every pair is comparable. An antichain is a subset in which no two distinct elements are comparable.",
          "Maximal element: no element strictly above it. Maximum (greatest): above every other element. Dual definitions for minimal / least.",
        ],
        example: "(ℕ, |) — divisibility — is a poset. 2 and 3 are incomparable, 1 is the least element, prime powers form chains.",
        widget: "poset-explorer",
      },
      {
        id: "r7",
        title: "Hasse Diagrams",
        summary: "Strip the obvious arrows to reveal the order at a glance.",
        details: [
          "Draw the poset as a graph with the smaller elements lower down.",
          "Remove self-loops (reflexivity) and transitive edges — only 'cover' relations remain.",
          "An edge a — b means a < b and there is no c with a < c < b.",
          "Read order off the diagram: a ≼ b iff a is reachable from b by walking downward.",
        ],
        example: "The Hasse diagram of divisors of 12 looks like a diamond: 1 at the bottom, 2 and 3 above it, 6 above 2, 4 above 2, 12 at the top joining 4 and 6.",
        widget: "hasse-builder",
      },
      {
        id: "r8",
        title: "Chains, Antichains & Lattices",
        summary: "Subsets of comparable / incomparable elements; posets with meet & join.",
        details: [
          "A chain is a totally-ordered subset. The length of a finite chain is one less than its size.",
          "An antichain is a subset where no two elements are comparable.",
          "Dilworth's theorem: in any finite poset, the minimum number of chains needed to cover the set equals the size of the largest antichain.",
          "A lattice is a poset where every pair {a, b} has a unique meet (greatest lower bound) ∧ and join (least upper bound) ∨.",
        ],
        example: "In D₃₀ (divisors of 30 ordered by |), the longest chain is 1|2|6|30 (length 3), and {2, 3, 5} is an antichain.",
        widget: "chain-antichain",
      },
      {
        id: "r9",
        title: "Types of Lattices & Sublattices",
        summary: "Bounded, distributive, complemented, Boolean; sublattices preserve ∧, ∨.",
        details: [
          "Bounded lattice: has a top ⊤ and bottom ⊥.",
          "Distributive lattice: ∧ distributes over ∨ and vice versa.",
          "Complemented lattice: every element a has a complement a' with a ∧ a' = ⊥ and a ∨ a' = ⊤.",
          "A Boolean lattice is distributive, complemented and bounded — the algebra of truth values.",
          "A sublattice S of L is a non-empty subset closed under ∧ and ∨ (so the meet/join in S matches the meet/join in L).",
        ],
        example: "The power set of any set S ordered by ⊆ is a Boolean lattice: meet is ∩, join is ∪, complement is set complement, ⊥ = ∅, ⊤ = S.",
        widget: "lattice-visualiser",
      },
    ],
    selfLearning: [
      "Use relations to model foreign-key constraints in relational databases.",
      "Analyse social-network reachability with transitive closure.",
      "Apply posets to scheduling and dependency resolution (e.g. topological sort).",
    ],
    importantQuestions: [
      { q: "Define equivalence relation. Prove that congruence modulo n is an equivalence relation on ℤ.", marks: 7, module: "Module II", tags: ["equivalence"] },
      { q: "Find the transitive closure of the relation R on {1,2,3,4} given by matrix M using Warshall's algorithm.", marks: 7, module: "Module II", tags: ["warshall"] },
      { q: "Define poset and lattice. Check whether D₁₂ (divisors of 12) under divisibility forms a lattice.", marks: 7, module: "Module II", tags: ["poset", "lattice"] },
      { q: "Draw the Hasse diagram of D₂₄ (divisors of 24 under divisibility). Find its maximal and minimal elements.", marks: 7, module: "Module II", tags: ["hasse"] },
      { q: "State and prove whether the relation R = {(a,b): a−b is even} on ℤ is an equivalence relation.", marks: 5, module: "Module II", tags: ["equivalence"] },
      { q: "Define closure of a relation. Find the reflexive, symmetric, and transitive closures of R = {(1,2),(2,3)} on {1,2,3}.", marks: 7, module: "Module II", tags: ["closure"] },
      { q: "Differentiate between a chain and an antichain. Give an example of each in (D₃₀, |).", marks: 5, module: "Module II", tags: ["chain"] },
      { q: "Define distributive and complemented lattices. Is the power-set lattice P(S) Boolean? Justify.", marks: 5, module: "Module II", tags: ["lattice"] },
    ],
    quiz: [
      {
        q: "A relation that is reflexive, symmetric and transitive is called:",
        options: ["Partial order", "Equivalence relation", "Function", "Antichain"],
        answer: 1,
        explain: "Those three properties together define an equivalence relation.",
      },
      {
        q: "Warshall's algorithm computes the:",
        options: ["Reflexive closure", "Symmetric closure", "Transitive closure", "Equivalence class"],
        answer: 2,
        explain: "Warshall's iterative O(n³) procedure produces the transitive closure.",
      },
      {
        q: "In a Hasse diagram, the omitted edges are:",
        options: ["Loops only", "Transitive edges only", "Loops and transitive edges", "Symmetric edges"],
        answer: 2,
        explain: "We remove self-loops (reflexivity) and any edge implied by transitivity, leaving only cover relations.",
      },
      {
        q: "The power set P(S) ordered by ⊆ is a:",
        options: ["Chain", "Boolean lattice", "Antichain", "Equivalence class"],
        answer: 1,
        explain: "It is a bounded, distributive, complemented lattice — i.e. a Boolean lattice.",
      },
    ],
  },

  // ─────────────────────────── MODULE III ───────────────────────────
  {
    id: "m3",
    index: "III",
    title: "Functions",
    tagline: "Relations with exactly one output per input.",
    hours: 3,
    co: "CO3",
    color: "from-violet-400/30 to-violet-500/10",
    accent: "text-violet-700",
    border: "border-violet-200",
    chip: "bg-violet-100 text-violet-700",
    overview:
      "Functions are special relations — every input has exactly one output. Module III classifies functions as injective, surjective or bijective, studies composition and inverse functions, and links these abstractions to real applications from neural-network layers to insurance pricing.",
    topics: [
      {
        id: "f1",
        title: "Injective (One-to-One) Functions",
        summary: "Distinct inputs map to distinct outputs.",
        details: [
          "f : A → B is injective iff f(a₁) = f(a₂) ⇒ a₁ = a₂.",
          "Equivalently, a₁ ≠ a₂ ⇒ f(a₁) ≠ f(a₂).",
          "Horizontal-line test: a horizontal line crosses the graph at most once.",
          "For finite sets, |A| ≤ |B| is necessary for an injection to exist.",
        ],
        example: "f : ℝ → ℝ, f(x) = 2x + 1 is injective. f(x) = x² is not, because f(2) = f(−2) = 4.",
        widget: "function-injective",
      },
      {
        id: "f2",
        title: "Surjective (Onto) Functions",
        summary: "Every element of the codomain is hit.",
        details: [
          "f : A → B is surjective iff for every b ∈ B there exists a ∈ A with f(a) = b.",
          "Equivalently, the image f(A) equals the entire codomain B.",
          "For finite sets, |A| ≥ |B| is necessary for a surjection to exist.",
          "A function with codomain ℝ but range only [0, ∞) (like x²) is not surjective onto ℝ.",
        ],
        example: "f : ℝ → ℝ, f(x) = x³ is surjective (every real has a real cube root). f : ℝ → [0, ∞), f(x) = x² is surjective.",
        widget: "function-surjective",
      },
      {
        id: "f3",
        title: "Bijective Functions",
        summary: "Both injective and surjective — a perfect pairing.",
        details: [
          "A bijection pairs every element of A with exactly one element of B and vice versa.",
          "Bijection ⇔ invertible: there is a function f⁻¹ : B → A with f∘f⁻¹ = id_B and f⁻¹∘f = id_A.",
          "Two sets have the same cardinality iff a bijection exists between them — this is how we compare infinite sizes.",
          "For finite sets, a bijection exists iff |A| = |B|.",
        ],
        example: "f : ℤ → ℤ, f(n) = n + 1 is a bijection (shifts every integer up by one). Its inverse is f⁻¹(n) = n − 1.",
        widget: "function-bijective",
      },
      {
        id: "f4",
        title: "Composition of Functions",
        summary: "Plumbing functions together: (g ∘ f)(x) = g(f(x)).",
        details: [
          "If f : A → B and g : B → C, the composition g ∘ f : A → C is defined by (g ∘ f)(a) = g(f(a)).",
          "Composition is associative: (h ∘ g) ∘ f = h ∘ (g ∘ f). It is generally not commutative.",
          "Composition of two injections is an injection; of two surjections is a surjection; of two bijections is a bijection.",
          "If f is a bijection, (f⁻¹ ∘ f) = id_A and (f ∘ f⁻¹) = id_B.",
        ],
        example: "f(x) = x + 1, g(x) = x². Then (g ∘ f)(x) = (x+1)², but (f ∘ g)(x) = x² + 1 — different functions.",
        widget: "composition",
      },
      {
        id: "f5",
        title: "Inverse Functions",
        summary: "Undoing a bijection.",
        details: [
          "Only bijections have inverses. If f : A → B is bijective, its inverse f⁻¹ : B → A sends each b to the unique a with f(a) = b.",
          "Graphically, the graph of f⁻¹ is the reflection of the graph of f across the line y = x.",
          "(f⁻¹)⁻¹ = f and (g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹ (note the order swap).",
          "For real functions, common inverses: ln ↔ exp, arcsin ↔ sin (on restricted domain), √ ↔ x² (on [0, ∞)).",
        ],
        example: "f(x) = 3x − 2 is bijective on ℝ. Solve y = 3x − 2 to get x = (y + 2)/3, so f⁻¹(y) = (y + 2)/3.",
        widget: "inverse-function",
      },
      {
        id: "f6",
        title: "Real-Life Applications of Functions",
        summary: "Where functions quietly run the world.",
        details: [
          "Neural networks: each layer is a function σ(W·x + b) composed across layers — the network itself is a giant composition.",
          "Insurance: a risk-scoring function maps applicant features to a premium bracket.",
          "Tax brackets: income → tax owed is a piecewise-linear function.",
          "Vending machines: button sequence → product is a (deterministic) function.",
          "Cryptography: encryption is an injective function; decryption is its inverse.",
        ],
        example: "A single neuron: f(x) = σ(wᵀ x + b). Stacking neurons composes thousands of such functions.",
        widget: "function-applications",
      },
    ],
    selfLearning: [
      "Implement a feed-forward layer in NumPy to see composition in action.",
      "Design a tax-bracket calculator using piecewise functions.",
      "Build a vending-machine state machine whose transition map is a function.",
    ],
    importantQuestions: [
      { q: "Define injective, surjective, and bijective functions with one example each.", marks: 5, module: "Module III", tags: ["functions"] },
      { q: "If f(x) = 2x+3 and g(x) = x², find (g∘f)(x), (f∘g)(x), and (f∘f)(x). State which compositions are equal.", marks: 5, module: "Module III", tags: ["composition"] },
      { q: "Find the inverse of f(x) = (3x+2)/(x−1), x ≠ 1. State the domain and range of f and f⁻¹.", marks: 7, module: "Module III", tags: ["inverse"] },
      { q: "Show that f : ℝ → ℝ given by f(x) = 3x − 5 is bijective and find its inverse.", marks: 5, module: "Module III", tags: ["inverse"] },
      { q: "Let f : A → B and g : B → C be bijections. Prove that g ∘ f is a bijection and (g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹.", marks: 7, module: "Module III", tags: ["proof"] },
      { q: "Give two real-life applications of functions in computer science and engineering.", marks: 5, module: "Module III", tags: ["applications"] },
    ],
    quiz: [
      {
        q: "f : ℝ → ℝ, f(x) = x³ is:",
        options: ["Injective only", "Surjective only", "Bijective", "Neither"],
        answer: 2,
        explain: "Every real has exactly one real cube root — f is one-to-one and onto, hence bijective.",
      },
      {
        q: "If f and g are bijections, then g ∘ f is:",
        options: ["Injective only", "Surjective only", "Bijective", "Not necessarily a function"],
        answer: 2,
        explain: "Composition of two bijections is again a bijection.",
      },
      {
        q: "(g ∘ f)⁻¹ equals:",
        options: ["f⁻¹ ∘ g⁻¹", "g⁻¹ ∘ f⁻¹", "f ∘ g", "(gf)⁻¹"],
        answer: 0,
        explain: "Order reverses: (g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹.",
      },
    ],
  },

  // ─────────────────────────── MODULE IV ───────────────────────────
  {
    id: "m4",
    index: "IV",
    title: "Counting",
    tagline: "How to count without listing.",
    hours: 5,
    co: "CO4",
    color: "from-rose-400/30 to-rose-500/10",
    accent: "text-rose-700",
    border: "border-rose-200",
    chip: "bg-rose-100 text-rose-700",
    overview:
      "Counting is the art of computing sizes without enumerating. Module IV covers the pigeonhole and inclusion-exclusion principles — the two great workhorses of discrete counting — and the powerful idea of recurrence relations, which describe a quantity in terms of its own earlier values and unlock the analysis of recursive algorithms.",
    topics: [
      {
        id: "c1",
        title: "Pigeonhole Principle",
        summary: "If n items go into m holes and n > m, some hole has ≥ 2 items.",
        details: [
          "Simple form: if n items are placed into m containers and n > m, then at least one container holds at least two items.",
          "Generalised form: at least one container holds at least ⌈n / m⌉ items.",
          "Surprisingly deep — used to prove properties of sequences, integer sums, and geometric configurations.",
          "Classic application: among any 367 people, at least two share a birthday (366 possible days).",
        ],
        example: "Among any 13 people, at least two were born in the same month (13 > 12).",
        widget: "pigeonhole",
      },
      {
        id: "c2",
        title: "Inclusion–Exclusion Principle",
        summary: "|A ∪ B| = |A| + |B| − |A ∩ B|, generalised to many sets.",
        details: [
          "Two sets: |A ∪ B| = |A| + |B| − |A ∩ B|.",
          "Three sets: |A ∪ B ∪ C| = |A|+|B|+|C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|.",
          "General n-set form alternates signs of the k-fold intersections.",
          "Standard application: count integers in [1, N] divisible by none of a set of primes — the sieve of Eratosthenes in disguise.",
        ],
        example: "In a class of 30, 18 take maths, 15 take physics, 10 take both. Total taking maths or physics = 18+15−10 = 23.",
        widget: "inclusion-exclusion",
      },
      {
        id: "c3",
        title: "Recurrence Relations",
        summary: "Define aₙ in terms of earlier terms — Fibonacci, towers of Hanoi, etc.",
        details: [
          "A recurrence relation defines a sequence by giving aₙ as a function of preceding terms plus initial conditions.",
          "Linear homogeneous with constant coefficients: aₙ = c₁aₙ₋₁ + c₂aₙ₋₂ + … + cₖaₙ₋ₖ.",
          "Solve by finding roots r₁, r₂, … of the characteristic equation. Distinct roots give aₙ = A·r₁ⁿ + B·r₂ⁿ + …",
          "Repeated root r of multiplicity m contributes (A₀ + A₁n + … + Aₘ₋₁nᵐ⁻¹) · rⁿ.",
          "Algorithm analysis: T(n) = 2T(n/2) + n (merge sort) → T(n) = Θ(n log n) by the master theorem.",
        ],
        example: "Fibonacci: F₀ = 0, F₁ = 1, Fₙ = Fₙ₋₁ + Fₙ₋₂. Closed form (Binet): Fₙ = (φⁿ − ψⁿ)/√5 with φ = (1+√5)/2.",
        widget: "recurrence-solver",
      },
      {
        id: "c4",
        title: "Solving Recurrence Relations",
        summary: "Characteristic equation, generating functions, master theorem.",
        details: [
          "Method 1 — Characteristic equation: solve rⁿ = c₁rⁿ⁻¹ + … + cₖ for r, then match initial conditions.",
          "Method 2 — Generating functions: turn the sequence into a power series G(x) = Σ aₙxⁿ and manipulate algebraically.",
          "Method 3 — Iteration / unfolding: repeatedly expand the recurrence and spot the pattern.",
          "Method 4 — Master theorem: for T(n) = aT(n/b) + f(n), classify f vs. n^(log_b a) and pick the closed form.",
          "Non-homogeneous terms (like +1 or +n) require a particular solution added to the homogeneous one.",
        ],
        example: "T(n) = 2T(n−1) + 1, T(0) = 0 → characteristic r = 2, particular = −1, so T(n) = A·2ⁿ − 1, T(0)=0 ⇒ A=1, T(n) = 2ⁿ − 1 (Hanoi!).",
        widget: "solving-methods",
      },
    ],
    selfLearning: [
      "Use the master theorem to analyse divide-and-conquer algorithms (merge sort, quick sort, Strassen).",
      "Apply counting techniques to probability and decision-making under uncertainty.",
      "Model population growth with linear recurrence relations.",
    ],
    importantQuestions: [
      { q: "State and prove the pigeonhole principle. Show that in any group of 367 people, at least two share a birthday.", marks: 5, module: "Module IV", tags: ["pigeonhole"] },
      { q: "Using inclusion-exclusion, find the number of integers between 1 and 1000 divisible by 3, 5, or 7.", marks: 7, module: "Module IV", tags: ["inclusion-exclusion"] },
      { q: "Solve the recurrence relation aₙ = 2aₙ₋₁ + 3aₙ₋₂ with a₀ = 1, a₁ = 2.", marks: 7, module: "Module IV", tags: ["recurrence"] },
      { q: "Solve the Fibonacci recurrence Fₙ = Fₙ₋₁ + Fₙ₋₂, F₀ = 0, F₁ = 1 using the characteristic equation.", marks: 7, module: "Module IV", tags: ["recurrence"] },
      { q: "Solve T(n) = 2T(n/2) + n, T(1) = 1 using the master theorem.", marks: 5, module: "Module IV", tags: ["master theorem"] },
      { q: "Solve the Towers of Hanoi recurrence T(n) = 2T(n−1) + 1, T(1) = 1.", marks: 5, module: "Module IV", tags: ["recurrence"] },
      { q: "In a class of 60 students, 35 study maths, 30 study CS, and 20 study both. How many study at least one subject?", marks: 5, module: "Module IV", tags: ["inclusion-exclusion"] },
      { q: "Show that among any n+1 integers chosen from {1, 2, …, 2n}, two of them are relatively prime.", marks: 7, module: "Module IV", tags: ["pigeonhole"] },
    ],
    quiz: [
      {
        q: "Minimum number of people needed to guarantee two share a birthday (ignoring Feb 29)?",
        options: ["365", "366", "367", "730"],
        answer: 2,
        explain: "There are 366 possible birthdays; with 367 people the pigeonhole principle forces a duplicate.",
      },
      {
        q: "|A ∪ B| equals:",
        options: ["|A| + |B|", "|A| + |B| + |A ∩ B|", "|A| + |B| − |A ∩ B|", "|A| · |B|"],
        answer: 2,
        explain: "Inclusion-exclusion subtracts the doubly-counted intersection once.",
      },
      {
        q: "Closed form of aₙ = 2aₙ₋₁, a₀ = 3 is:",
        options: ["3 · 2ⁿ", "2 · 3ⁿ", "3ⁿ", "2ⁿ"],
        answer: 0,
        explain: "Geometric with ratio 2 and initial 3: aₙ = 3 · 2ⁿ.",
      },
      {
        q: "Merge sort's recurrence T(n) = 2T(n/2) + n solves to:",
        options: ["Θ(n)", "Θ(n log n)", "Θ(n²)", "Θ(log n)"],
        answer: 1,
        explain: "Case 2 of the master theorem with a=2, b=2, f(n)=n.",
      },
    ],
  },

  // ─────────────────────────── MODULE V ───────────────────────────
  {
    id: "m5",
    index: "V",
    title: "Algebraic Structures",
    tagline: "Sets with operations that obey laws.",
    hours: 7,
    co: "CO5",
    color: "from-teal-400/30 to-teal-500/10",
    accent: "text-teal-700",
    border: "border-teal-200",
    chip: "bg-teal-100 text-teal-700",
    overview:
      "An algebraic structure is a set together with one or more operations satisfying axioms. Module V climbs the ladder from semigroups to monoids to groups, explores subgroups, Abelian and cyclic groups, and finally glimpses two-operation structures such as rings — the foundation for error-correcting codes and abstract algebra.",
    topics: [
      {
        id: "a1",
        title: "Semigroups",
        summary: "A set with an associative binary operation.",
        details: [
          "A semigroup is (S, *) where * : S × S → S is associative: (a*b)*c = a*(b*c) for all a, b, c.",
          "Closure is built into the definition: a * b ∈ S.",
          "No identity element is required (that upgrade is a monoid) and no inverses (that upgrade is a group).",
          "Example: (ℕ, +) is a semigroup but not a monoid (no 0); (ℕ≥1, +) is too.",
        ],
        example: "Positive integers under addition form a semigroup — adding two positives gives a positive, and addition is associative.",
        widget: "algebra-tester",
      },
      {
        id: "a2",
        title: "Monoids",
        summary: "A semigroup with an identity element e.",
        details: [
          "A monoid (M, *, e) is a semigroup with an element e ∈ M such that e * a = a * e = a for every a ∈ M.",
          "Identity is unique: if e and e' are both identities, then e = e * e' = e'.",
          "Many programming structures are monoids: strings with concatenation and '', lists with ++ and [], numbers with + and 0 (or · and 1).",
          "A monoid need not have inverses — strings can't be 'un-concatenated' in general.",
        ],
        example: "(ℕ₀, +, 0) is a monoid: 0 is the additive identity. So is (strings, concat, '').",
        widget: "algebra-tester",
      },
      {
        id: "a3",
        title: "Groups",
        summary: "A monoid where every element has an inverse.",
        details: [
          "A group (G, *, e) is a monoid in which every a ∈ G has an inverse a⁻¹ with a * a⁻¹ = a⁻¹ * a = e.",
          "Group axioms: closure, associativity, identity, inverses.",
          "Order of a group: |G|. Order of an element a: smallest n with aⁿ = e (or ∞ if none).",
          "If a * b = b * a for all a, b the group is Abelian (commutative). Otherwise non-Abelian.",
        ],
        example: "(ℤ, +, 0) is an infinite Abelian group. (S₃, ∘) — permutations of 3 items — is the smallest non-Abelian group, order 6.",
        widget: "group-tester",
      },
      {
        id: "a4",
        title: "Subgroups",
        summary: "Subsets that are groups in their own right.",
        details: [
          "H ≤ G is a subgroup iff H is non-empty and closed under * and inverses.",
          "Lagrange's theorem: for finite G, |H| divides |G|.",
          "The trivial subgroup {e} and G itself are always subgroups; proper subgroups are the rest.",
          "Subgroup test: a non-empty H is a subgroup iff for every a, b ∈ H, a * b⁻¹ ∈ H.",
        ],
        example: "(2ℤ, +) is a subgroup of (ℤ, +). The rotations of a square form a subgroup of D₄.",
        widget: "subgroup-finder",
      },
      {
        id: "a5",
        title: "Abelian & Cyclic Groups",
        summary: "Commutative groups and groups generated by a single element.",
        details: [
          "Abelian: a * b = b * a. Examples: (ℤ,+), (ℝ,+), (ℝ*,·), (ℤₙ,+).",
          "Non-Abelian: matrix groups GL(n), symmetric groups Sₙ for n ≥ 3, dihedral groups Dₙ for n ≥ 3.",
          "The cyclic subgroup ⟨a⟩ = {aⁿ : n ∈ ℤ} is the smallest subgroup containing a.",
          "A group G is cyclic if G = ⟨g⟩ for some g. Cyclic groups are Abelian and classified by their order.",
          "Every group of prime order is cyclic (and simple).",
        ],
        example: "The Klein four-group V₄ = ℤ₂ × ℤ₂ has elements {e, a, b, ab} with a² = b² = (ab)² = e — Abelian, but no element has order 4, so not cyclic.",
        widget: "cyclic-generator",
      },
      {
        id: "a6",
        title: "Rings (Two Binary Operations)",
        summary: "A set with + and · satisfying ring axioms.",
        details: [
          "A ring (R, +, ·) is a set with two binary operations such that (R, +) is an Abelian group, (R, ·) is a semigroup, and · distributes over + on both sides: a·(b+c) = a·b + a·c and (a+b)·c = a·c + b·c.",
          "A ring with multiplicative identity (1) is a ring with unity.",
          "A commutative ring has a·b = b·a.",
          "An integral domain has no zero divisors: a·b = 0 ⇒ a = 0 or b = 0.",
          "A field is a commutative ring with unity in which every non-zero element has a multiplicative inverse.",
        ],
        example: "(ℤ, +, ·) is a commutative ring with unity and no zero divisors — an integral domain but not a field (2 has no inverse). (ℚ, ℝ, ℂ) are fields.",
        widget: "ring-tester",
      },
    ],
    selfLearning: [
      "Error-correcting codes (Hamming, Reed–Solomon) rely on finite fields and ring arithmetic.",
      "Public-key cryptography (RSA, Diffie–Hellman) uses the group (ℤₙ*, ·).",
      "Crystallographic groups describe molecular symmetries.",
    ],
    importantQuestions: [
      { q: "Define a group. Show that (ℤ, +) is an Abelian group but (ℤ, ·) is not.", marks: 7, module: "Module V", tags: ["groups"] },
      { q: "State and prove Lagrange's theorem on the order of a subgroup.", marks: 7, module: "Module V", tags: ["subgroups"] },
      { q: "Prove that every group of prime order is cyclic.", marks: 5, module: "Module V", tags: ["cyclic"] },
      { q: "Define ring, integral domain, and field. Give one example of each.", marks: 5, module: "Module V", tags: ["rings"] },
      { q: "Show that (ℤₙ, +) is a cyclic group. Find all its generators when n = 6.", marks: 5, module: "Module V", tags: ["cyclic"] },
      { q: "Prove that the intersection of two subgroups of a group G is also a subgroup of G.", marks: 5, module: "Module V", tags: ["subgroups"] },
      { q: "Distinguish between a semigroup, a monoid, and a group with one example of each.", marks: 5, module: "Module V", tags: ["overview"] },
      { q: "Show that (ℤ₆, +₆) is a group but (ℤ₆, ×₆) is not. Is (ℤ₆, +₆, ×₆) a ring? Justify.", marks: 7, module: "Module V", tags: ["rings"] },
    ],
    quiz: [
      {
        q: "A monoid is a semigroup that also has:",
        options: ["Inverses", "Commutativity", "An identity element", "An associative operation"],
        answer: 2,
        explain: "Monoid = semigroup + identity element. Inverses would make it a group.",
      },
      {
        q: "Lagrange's theorem states that for a finite group G and subgroup H:",
        options: ["|H| = |G|", "|H| divides |G|", "|G| divides |H|", "|H| < |G|"],
        answer: 1,
        explain: "The order of any subgroup divides the order of the group.",
      },
      {
        q: "Which of the following is NOT a field?",
        options: ["(ℚ, +, ·)", "(ℝ, +, ·)", "(ℤ, +, ·)", "(ℂ, +, ·)"],
        answer: 2,
        explain: "ℤ is only an integral domain — most elements (e.g. 2) lack a multiplicative inverse.",
      },
      {
        q: "The smallest non-Abelian group is:",
        options: ["S₂ (order 2)", "S₃ (order 6)", "ℤ₄ (order 4)", "Klein four V₄"],
        answer: 1,
        explain: "S₃, the symmetric group on 3 letters, has order 6 and is non-Abelian. All groups of order < 6 are Abelian.",
      },
    ],
  },

  // ─────────────────────────── MODULE VI ───────────────────────────
  {
    id: "m6",
    index: "VI",
    title: "Graph Theory",
    tagline: "Networks, paths, and the geometry of connections.",
    hours: 8,
    co: "CO6",
    color: "from-fuchsia-400/30 to-fuchsia-500/10",
    accent: "text-fuchsia-700",
    border: "border-fuchsia-200",
    chip: "bg-fuchsia-100 text-fuchsia-700",
    overview:
      "Graph theory is the mathematics of connections. Module VI covers graph types and representations, walks/paths/circuits, connectedness, homomorphism and isomorphism, the celebrated Euler and Hamiltonian problems, planar graphs, cut vertices, and an array of real-life applications from routing to social networks.",
    topics: [
      {
        id: "g1",
        title: "Types of Graphs",
        summary: "Simple, multigraph, digraph, weighted, complete, bipartite, regular.",
        details: [
          "Simple graph: undirected, no loops, no multi-edges.",
          "Multigraph: parallel edges allowed. Pseudograph: also allows loops.",
          "Directed graph (digraph): edges are ordered pairs; in-degree and out-degree replace degree.",
          "Complete graph Kₙ: every pair of vertices connected by a unique edge — has n(n−1)/2 edges.",
          "Bipartite graph: V splits into two parts with edges only between parts. Complete bipartite Kₘ,ₙ has mn edges.",
          "Regular graph: every vertex has the same degree.",
        ],
        example: "K₄ (complete on 4 vertices) has 6 edges and is 3-regular. K₃,₃ (utility graph) is bipartite and 3-regular.",
        widget: "graph-types",
      },
      {
        id: "g2",
        title: "Graph Representation",
        summary: "Adjacency matrix, adjacency list, incidence matrix.",
        details: [
          "Adjacency matrix A: A[i,j] = 1 (or weight) if edge (i,j) exists, else 0. O(V²) space, O(1) edge lookup.",
          "Adjacency list: for each vertex, a list of neighbours. O(V+E) space — best for sparse graphs.",
          "Incidence matrix: rows = vertices, columns = edges, entries mark which vertices each edge touches.",
          "For digraphs, use signs or two columns per edge to encode direction.",
        ],
        example: "K₃ adjacency matrix is [[0,1,1],[1,0,1],[1,1,0]] — zeros on the diagonal, ones elsewhere.",
        widget: "graph-representation",
      },
      {
        id: "g3",
        title: "Subgraphs & Operations on Graphs",
        summary: "Subgraph, induced subgraph, union, intersection, complement.",
        details: [
          "A subgraph H of G has V(H) ⊆ V(G) and E(H) ⊆ E(G) with all endpoints in V(H).",
          "An induced subgraph G[S] contains every edge of G whose endpoints lie in S ⊆ V(G).",
          "Union G₁ ∪ G₂, intersection G₁ ∩ G₂, and (edge-)complement Ḡ are defined vertex-wise / edge-wise.",
          "Other operations: join G₁ + G₂, Cartesian product G₁ × G₂, deletion of vertices / edges.",
        ],
        example: "Deleting vertex 2 from K₄ leaves K₃. The complement of C₄ is two disjoint edges.",
        widget: "graph-operations",
      },
      {
        id: "g4",
        title: "Walks, Paths, Circuits",
        summary: "Sequences of vertices and edges with progressively fewer repetitions.",
        details: [
          "Walk: any sequence v₀ e₁ v₁ e₂ … eₖ vₖ of alternating vertices and edges.",
          "Trail: a walk with no repeated edge.",
          "Path: a walk with no repeated vertex (so no repeated edge either).",
          "Circuit (closed trail): starts and ends at the same vertex, no edge repeated.",
          "Cycle: a circuit with no repeated vertex except the start/end.",
        ],
        example: "In K₃, a — b — c — a is a cycle of length 3. a — b — a (using the same edge twice) is only a walk.",
        widget: "walk-finder",
      },
      {
        id: "g5",
        title: "Connected & Disconnected Graphs",
        summary: "A graph is connected if any two vertices have a path between them.",
        details: [
          "Connected: every pair of vertices is joined by some path.",
          "A disconnected graph splits into maximal connected subgraphs called components.",
          "A cut vertex (articulation point) is a vertex whose removal increases the number of components.",
          "A bridge is an edge whose removal disconnects the graph.",
          "Vertex- and edge-connectivity measure robustness to failures.",
        ],
        example: "In a tree on n vertices, every internal vertex is a cut vertex and every edge is a bridge — removing any one breaks the tree.",
        widget: "connected-components",
      },
      {
        id: "g6",
        title: "Homomorphism & Isomorphism of Graphs",
        summary: "When are two graphs 'the same'?",
        details: [
          "An isomorphism G ≅ H is a bijection f : V(G) → V(H) preserving adjacency: (u,v) ∈ E(G) ⇔ (f(u), f(v)) ∈ E(H).",
          "Isomorphic graphs have the same number of vertices, edges, degree sequence, and connected components.",
          "A homomorphism is an adjacency-preserving map but need not be bijective.",
          "Graph isomorphism is famously in NP but neither known NP-complete nor known in P.",
        ],
        example: "Any two cycles of length n are isomorphic, regardless of how they are drawn — the labels and embedding don't matter, only the structure.",
        widget: "isomorphism-tester",
      },
      {
        id: "g7",
        title: "Euler Graphs",
        summary: "Traverse every edge exactly once and return to start.",
        details: [
          "An Euler circuit is a circuit that uses every edge exactly once. A graph with one is called Eulerian.",
          "Euler's theorem: a connected graph is Eulerian iff every vertex has even degree.",
          "An Euler trail (not closed) exists iff exactly two vertices have odd degree — those are the endpoints.",
          "Fleury's algorithm and Hierholzer's algorithm construct Euler circuits in linear time.",
        ],
        example: "The Königsberg bridges problem has 4 vertices with degrees 3, 3, 3, 5 — all odd, so no Euler circuit exists (Euler's 1736 negative answer).",
        widget: "euler-circuit",
      },
      {
        id: "g8",
        title: "Hamiltonian Graphs",
        summary: "Visit every vertex exactly once and return to start.",
        details: [
          "A Hamiltonian cycle visits every vertex exactly once (apart from returning to the start).",
          "A Hamiltonian path visits every vertex once but need not return.",
          "No simple characterisation is known — deciding Hamiltonicity is NP-complete.",
          "Sufficient conditions: Dirac (every vertex has degree ≥ n/2 for n ≥ 3), Ore (deg(u)+deg(v) ≥ n for every non-adjacent pair).",
        ],
        example: "The complete graph Kₙ is Hamiltonian for n ≥ 3 — any permutation of vertices gives a Hamiltonian cycle.",
        widget: "hamiltonian-cycle",
      },
      {
        id: "g9",
        title: "Planar Graphs",
        summary: "Drawings with no crossing edges.",
        details: [
          "A graph is planar if it can be drawn in the plane with no crossing edges.",
          "Euler's formula: for a connected planar graph, V − E + F = 2, where F is the number of faces.",
          "For planar simple graphs with V ≥ 3: E ≤ 3V − 6. Tighten to E ≤ 2V − 4 if no triangles (bipartite).",
          "Kuratowski's theorem: a graph is non-planar iff it contains a subdivision of K₅ or K₃,₃.",
        ],
        example: "K₄ is planar (draw as a triangle with a vertex inside). K₅ and K₃,₃ are not — they are the forbidden minors.",
        widget: "planarity-tester",
      },
      {
        id: "g10",
        title: "Cut Vertices & Real-Life Applications",
        summary: "Vulnerability points and real-world networks.",
        details: [
          "A cut vertex's removal disconnects the graph — a single point of failure.",
          "A cut set is a set of vertices whose removal disconnects the graph. The vertex connectivity κ(G) is its smallest size.",
          "Real applications: road networks (find bottlenecks), social networks (find brokers), computer networks (find critical routers).",
          "Other applications: shortest paths (Dijkstra, Bellman–Ford, Floyd–Warshall), spanning trees (Kruskal, Prim), graph colouring (scheduling, register allocation), network flow (Ford–Fulkerson).",
        ],
        example: "In a star topology K₁,ₙ the centre is the unique cut vertex — its failure brings the whole network down.",
        widget: "cut-vertex",
      },
    ],
    selfLearning: [
      "Network flow problems and the Ford–Fulkerson max-flow min-cut theorem.",
      "Graph colouring and its use in timetabling, register allocation, and frequency assignment.",
      "Shortest-path algorithms (Dijkstra, A*) and minimum spanning trees (Kruskal, Prim) for routing and clustering.",
    ],
    importantQuestions: [
      { q: "State and prove Euler's formula for connected planar graphs. Use it to show that K₅ is non-planar.", marks: 7, module: "Module VI", tags: ["planar"] },
      { q: "Define Euler and Hamiltonian graphs. Give an example of a graph that is Eulerian but not Hamiltonian, and vice-versa.", marks: 7, module: "Module VI", tags: ["euler", "hamiltonian"] },
      { q: "State Kuratowski's theorem. Show that K₃,₃ is non-planar.", marks: 5, module: "Module VI", tags: ["planar"] },
      { q: "Define graph isomorphism. Show that the two given graphs are isomorphic (or otherwise).", marks: 7, module: "Module VI", tags: ["isomorphism"] },
      { q: "Prove that a connected graph has an Euler circuit iff every vertex has even degree.", marks: 7, module: "Module VI", tags: ["euler"] },
      { q: "Define cut vertex and bridge with examples. Find all cut vertices of the given graph.", marks: 5, module: "Module VI", tags: ["cut vertex"] },
      { q: "State Dirac's and Ore's sufficient conditions for a graph to be Hamiltonian.", marks: 5, module: "Module VI", tags: ["hamiltonian"] },
      { q: "Represent the given graph using (i) adjacency matrix, (ii) adjacency list. Find the degree of each vertex.", marks: 5, module: "Module VI", tags: ["representation"] },
      { q: "List three real-life applications of graph theory in computer science and engineering.", marks: 5, module: "Module VI", tags: ["applications"] },
    ],
    quiz: [
      {
        q: "Number of edges in the complete graph Kₙ is:",
        options: ["n", "n²", "n(n−1)/2", "2n"],
        answer: 2,
        explain: "Each pair of vertices is joined by exactly one edge: C(n, 2) = n(n−1)/2.",
      },
      {
        q: "A connected graph has an Euler circuit iff:",
        options: ["Every vertex has even degree", "It is complete", "It has no bridges", "It is planar"],
        answer: 0,
        explain: "Euler's theorem: even degree at every vertex is necessary and sufficient.",
      },
      {
        q: "Euler's formula for connected planar graphs is:",
        options: ["V + E = F", "V − E + F = 2", "V · E = F", "V − E − F = 0"],
        answer: 1,
        explain: "Vertices minus edges plus faces equals two: V − E + F = 2.",
      },
      {
        q: "Kuratowski's forbidden subgraphs for planarity are:",
        options: ["K₃ and K₄", "K₅ and K₃,₃", "K₆ and K₄,₄", "P₄ and C₄"],
        answer: 1,
        explain: "A graph is non-planar iff it contains a subdivision of K₅ or K₃,₃.",
      },
      {
        q: "A vertex whose removal disconnects the graph is called a:",
        options: ["Bridge", "Cut vertex", "Leaf", "Hub"],
        answer: 1,
        explain: "A cut vertex (or articulation point) increases the number of components when removed.",
      },
    ],
  },
];
