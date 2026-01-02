import { useState } from "react";
import { CalculatorForm } from "./components/CalculatorForm";
import { ResultCard } from "./components/ResultCard";
import { WealthChart } from "./components/WealthChart";
import { SummaryTable } from "./components/SummaryTable";
import { CalculatorDocumentation } from "./components/CalculatorDocumentation";
import { calculateSimulation, type SimulationResult } from "./lib/calculator";
import type { CalculationInput } from "./lib/schema";

function App() {
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [currentInputs, setCurrentInputs] = useState<CalculationInput | null>(null);

  const handleCalculate = (data: CalculationInput) => {
    const res = calculateSimulation(data);
    setResult(res);
    setCurrentInputs(data);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <header className="bg-white border-b border-gray-200 py-4 mb-8">
        <div className="container mx-auto px-4 max-w-5xl">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            🏠 Calculateur Achat vs Location
          </h1>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 max-w-5xl pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-6">
            <CalculatorForm onCalculate={handleCalculate} />
          </div>

          <div className="lg:col-span-8 space-y-8">
            <ResultCard result={result} />

            {result && currentInputs && (
              <>
                <WealthChart data={result.monthlyData} />
                <SummaryTable result={result} inputs={currentInputs} />
              </>
            )}

            <CalculatorDocumentation />
          </div>
        </div>
      </main>

      <footer className="py-6 text-center text-gray-500 text-sm">
        <p>Projet "Fly Wealth" - MVP Slice 1</p>
      </footer>
    </div>
  );
}

export default App;
