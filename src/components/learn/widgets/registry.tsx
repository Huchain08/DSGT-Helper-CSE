'use client'

import type { ComponentType } from 'react'

// Module 0 widgets
import { SetBuilderWidget, TruthTableMiniWidget, CartesianProductWidget, FunctionPreviewWidget, CountingCalculatorWidget, GraphBasicsWidget } from './m0-widgets'
// Module 1 widgets
import { SetHierarchyWidget, SetRepresentationWidget, SetLawsWidget, QuantifierExplorerWidget, ProofWalkerWidget } from './m1-widgets'
import { TruthTableWidget as TruthTableFull } from './truth-table'
import { VennWidget } from './venn'
// Module 2 widgets
import { RelationMatrixWidget, EquivalenceClassesWidget, ClosureVisualiserWidget, WarshallStepperWidget, PosetExplorerWidget, HasseBuilderWidget, ChainAntichainWidget, LatticeVisualiserWidget } from './m2-widgets'
import { RelationChecker } from './relation-checker'
// Module 3 widgets
import { FunctionInjectiveWidget, FunctionSurjectiveWidget, FunctionBijectiveWidget, CompositionWidget, InverseFunctionWidget, FunctionApplicationsWidget } from './m3-widgets'
// Module 4 widgets
import { InclusionExclusionWidget, SolvingMethodsWidget } from './m4-widgets'
import { PigeonholeWidget } from './pigeonhole'
import { RecurrenceSolver } from './recurrence-solver'
// Module 5 widgets
import { AlgebraTesterWidget, GroupTesterWidget, SubgroupFinderWidget, CyclicGeneratorWidget, RingTesterWidget } from './m5-widgets'
import { CayleyTableWidget } from './cayley-table'
// Module 6 widgets
import { GraphTypesWidget, GraphRepresentationWidget, GraphOperationsWidget, WalkFinderWidget, ConnectedComponentsWidget, IsomorphismTesterWidget, EulerCircuitWidget, HamiltonianCycleWidget, PlanarityTesterWidget, CutVertexWidget } from './m6-widgets'
import { GraphBuilder } from './graph-builder'

const REGISTRY: Record<string, ComponentType> = {
  // Module 0
  'set-builder': SetBuilderWidget,
  'truth-table-mini': TruthTableMiniWidget,
  'cartesian-product': CartesianProductWidget,
  'function-preview': FunctionPreviewWidget,
  'counting-calculator': CountingCalculatorWidget,
  'graph-basics': GraphBasicsWidget,
  // Module 1
  'set-hierarchy': SetHierarchyWidget,
  'set-representation': SetRepresentationWidget,
  'set-laws': SetLawsWidget,
  'truth-table': TruthTableFull,
  'quantifier-explorer': QuantifierExplorerWidget,
  'proof-walker': ProofWalkerWidget,
  // Module 2
  'relation-matrix': RelationMatrixWidget,
  'relation-properties': RelationChecker,
  'equivalence-classes': EquivalenceClassesWidget,
  'closure-visualiser': ClosureVisualiserWidget,
  'warshall-stepper': WarshallStepperWidget,
  'poset-explorer': PosetExplorerWidget,
  'hasse-builder': HasseBuilderWidget,
  'chain-antichain': ChainAntichainWidget,
  'lattice-visualiser': LatticeVisualiserWidget,
  // Module 3
  'function-injective': FunctionInjectiveWidget,
  'function-surjective': FunctionSurjectiveWidget,
  'function-bijective': FunctionBijectiveWidget,
  'composition': CompositionWidget,
  'inverse-function': InverseFunctionWidget,
  'function-applications': FunctionApplicationsWidget,
  // Module 4
  'pigeonhole': PigeonholeWidget,
  'inclusion-exclusion': InclusionExclusionWidget,
  'recurrence-solver': RecurrenceSolver,
  'solving-methods': SolvingMethodsWidget,
  // Module 5
  'algebra-tester': AlgebraTesterWidget,
  'group-tester': GroupTesterWidget,
  'subgroup-finder': SubgroupFinderWidget,
  'cyclic-generator': CyclicGeneratorWidget,
  'ring-tester': RingTesterWidget,
  // Module 6
  'graph-types': GraphTypesWidget,
  'graph-representation': GraphRepresentationWidget,
  'graph-operations': GraphOperationsWidget,
  'walk-finder': WalkFinderWidget,
  'connected-components': ConnectedComponentsWidget,
  'isomorphism-tester': IsomorphismTesterWidget,
  'euler-circuit': EulerCircuitWidget,
  'hamiltonian-cycle': HamiltonianCycleWidget,
  'planarity-tester': PlanarityTesterWidget,
  'cut-vertex': CutVertexWidget,
}

export function WidgetRegistry({ widgetKey }: { widgetKey: string }) {
  const Comp = REGISTRY[widgetKey]
  if (!Comp) {
    return (
      <div className="rounded-md border border-amber-200 bg-amber-50 p-3 text-xs text-amber-700">
        Widget <code className="font-mono">{widgetKey}</code> is not yet implemented.
      </div>
    )
  }
  return <Comp />
}
