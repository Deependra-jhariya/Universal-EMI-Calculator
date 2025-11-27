import { useState } from 'react';
import { LoanInput, EMIResult } from './types/loan';
import { calculateEMI } from './utils/emiCalculator';
import CalculatorForm from './components/CalculatorForm';
import ResultsDisplay from './components/ResultsDisplay';
import AmortizationSchedule from './components/AmortizationSchedule';
import { Calculator } from 'lucide-react';

function App() {
  const [result, setResult] = useState<EMIResult | null>(null);

  const handleCalculate = (input: LoanInput) => {
    const calculatedResult = calculateEMI(input);
    setResult(calculatedResult);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="bg-gradient-to-br from-blue-600 to-cyan-600 p-4 rounded-2xl shadow-lg">
              <Calculator className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Universal EMI Calculator
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Calculate EMI for any loan type worldwide - Home, Car, Personal, Business, Islamic Finance, and more
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <span className="px-4 py-2 bg-white rounded-full text-sm font-semibold text-gray-700 shadow-sm">
              15+ Loan Types
            </span>
            <span className="px-4 py-2 bg-white rounded-full text-sm font-semibold text-gray-700 shadow-sm">
              7 Interest Models
            </span>
            <span className="px-4 py-2 bg-white rounded-full text-sm font-semibold text-gray-700 shadow-sm">
              Global Currencies
            </span>
            <span className="px-4 py-2 bg-white rounded-full text-sm font-semibold text-gray-700 shadow-sm">
              Detailed Amortization
            </span>
          </div>
        </div>

        <div className="max-w-6xl mx-auto space-y-8">
          <CalculatorForm onCalculate={handleCalculate} />

          {result && (
            <>
              <ResultsDisplay result={result} />
              <AmortizationSchedule schedule={result.schedule} />
            </>
          )}

          {!result && (
            <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
              <div className="max-w-2xl mx-auto">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  How to Use
                </h3>
                <div className="space-y-4 text-left">
                  <div className="flex items-start gap-3">
                    <div className="bg-blue-100 text-blue-600 font-bold w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      1
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Select Loan Type</h4>
                      <p className="text-gray-600 text-sm">Choose from 15+ loan types including home, car, personal, business, Islamic finance, and more</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-blue-100 text-blue-600 font-bold w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      2
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Choose Interest Type</h4>
                      <p className="text-gray-600 text-sm">Select from reducing balance, flat rate, interest-only, balloon payment, lease, or Islamic finance models</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-blue-100 text-blue-600 font-bold w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      3
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Enter Loan Details</h4>
                      <p className="text-gray-600 text-sm">Fill in principal amount, interest rate, tenure, and optional fields like down payment and processing fee</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-blue-100 text-blue-600 font-bold w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      4
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Get Instant Results</h4>
                      <p className="text-gray-600 text-sm">View your monthly EMI, total interest, payment breakdown, and detailed amortization schedule</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <footer className="mt-16 text-center text-gray-600 text-sm">
          <p>Universal EMI Calculator - Supporting all loan types worldwide</p>
          <p className="mt-2">
            Accurate calculations using industry-standard financial formulas
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
