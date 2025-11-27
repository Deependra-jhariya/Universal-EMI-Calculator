import { useState } from 'react';
import { LoanType, InterestType, LoanInput } from '../types/loan';
import { Calculator } from 'lucide-react';

interface CalculatorFormProps {
  onCalculate: (input: LoanInput) => void;
}

const loanTypes: { value: LoanType; label: string }[] = [
  { value: 'home', label: 'Home Loan' },
  { value: 'personal', label: 'Personal Loan' },
  { value: 'car', label: 'Car Loan' },
  { value: 'bike', label: 'Bike Loan' },
  { value: 'education', label: 'Education Loan' },
  { value: 'business', label: 'Business Loan' },
  { value: 'mortgage', label: 'Mortgage' },
  { value: 'lap', label: 'Loan Against Property' },
  { value: 'credit-card', label: 'Credit Card EMI' },
  { value: 'gold', label: 'Gold Loan' },
  { value: 'green-energy', label: 'Green Energy Loan' },
  { value: 'farmer', label: 'Farmer Loan' },
  { value: 'bnpl', label: 'Buy Now Pay Later' },
  { value: 'microfinance', label: 'Microfinance Loan' },
  { value: 'islamic', label: 'Islamic Finance' },
];

const interestTypes: { value: InterestType; label: string; description: string }[] = [
  { value: 'reducing', label: 'Reducing Balance', description: 'Most common - interest on remaining balance' },
  { value: 'flat', label: 'Flat Rate', description: 'Interest on original principal throughout' },
  { value: 'interest-only', label: 'Interest Only', description: 'Pay interest monthly, principal at end' },
  { value: 'balloon', label: 'Balloon Payment', description: 'Large final payment at end' },
  { value: 'lease', label: 'Lease/Rental', description: 'Equipment or car lease' },
  { value: 'murabaha', label: 'Murabaha', description: 'Islamic - Fixed profit markup' },
  { value: 'ijara', label: 'Ijara', description: 'Islamic - Lease-to-own' },
];

export default function CalculatorForm({ onCalculate }: CalculatorFormProps) {
  const [loanType, setLoanType] = useState<LoanType>('home');
  const [interestType, setInterestType] = useState<InterestType>('reducing');
  const [principal, setPrincipal] = useState<string>('1000000');
  const [annualRate, setAnnualRate] = useState<string>('10');
  const [tenureYears, setTenureYears] = useState<string>('5');
  const [downPayment, setDownPayment] = useState<string>('0');
  const [processingFee, setProcessingFee] = useState<string>('0');
  const [balloonAmount, setBalloonAmount] = useState<string>('0');
  const [residualValue, setResidualValue] = useState<string>('0');
  const [profitMarkup, setProfitMarkup] = useState<string>('15');

  const showDownPayment = ['home', 'car', 'bike', 'lap'].includes(loanType);
  const showBalloon = interestType === 'balloon';
  const showResidual = interestType === 'lease';
  const showProfit = interestType === 'murabaha' || interestType === 'ijara';
  const showInterestRate = !showProfit;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const input: LoanInput = {
      principal: parseFloat(principal) || 0,
      annualInterestRate: showProfit ? 0 : parseFloat(annualRate) || 0,
      tenureMonths: (parseFloat(tenureYears) || 0) * 12,
      loanType,
      interestType,
      downPayment: parseFloat(downPayment) || 0,
      processingFee: parseFloat(processingFee) || 0,
      balloonAmount: parseFloat(balloonAmount) || 0,
      residualValue: parseFloat(residualValue) || 0,
      profitMarkup: parseFloat(profitMarkup) || 0,
    };

    onCalculate(input);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-cyan-600 p-3 rounded-xl">
          <Calculator className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Universal EMI Calculator</h2>
          <p className="text-sm text-gray-600">Calculate any type of loan EMI worldwide</p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Loan Type
            </label>
            <select
              value={loanType}
              onChange={(e) => setLoanType(e.target.value as LoanType)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none"
            >
              {loanTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Interest Type
            </label>
            <select
              value={interestType}
              onChange={(e) => setInterestType(e.target.value as InterestType)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none"
            >
              {interestTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label} - {type.description}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Principal Amount
            </label>
            <input
              type="number"
              value={principal}
              onChange={(e) => setPrincipal(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none"
              placeholder="Enter amount"
              required
            />
          </div>

          {showInterestRate && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Annual Interest Rate (%)
              </label>
              <input
                type="number"
                step="0.01"
                value={annualRate}
                onChange={(e) => setAnnualRate(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none"
                placeholder="e.g., 10.5"
                required
              />
            </div>
          )}

          {showProfit && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {interestType === 'murabaha' ? 'Profit Markup (%)' : 'Annual Profit Rate (%)'}
              </label>
              <input
                type="number"
                step="0.01"
                value={profitMarkup}
                onChange={(e) => setProfitMarkup(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none"
                placeholder="e.g., 15"
                required
              />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Loan Tenure (Years)
            </label>
            <input
              type="number"
              step="0.5"
              value={tenureYears}
              onChange={(e) => setTenureYears(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none"
              placeholder="e.g., 5"
              required
            />
          </div>

          {showDownPayment && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Down Payment
              </label>
              <input
                type="number"
                value={downPayment}
                onChange={(e) => setDownPayment(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none"
                placeholder="Optional"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Processing Fee
            </label>
            <input
              type="number"
              value={processingFee}
              onChange={(e) => setProcessingFee(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none"
              placeholder="Optional"
            />
          </div>
        </div>

        {showBalloon && (
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Balloon Payment Amount
            </label>
            <input
              type="number"
              value={balloonAmount}
              onChange={(e) => setBalloonAmount(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none"
              placeholder="Final large payment"
            />
            <p className="text-xs text-gray-500 mt-1">
              Large one-time payment at the end of loan tenure
            </p>
          </div>
        )}

        {showResidual && (
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Residual Value
            </label>
            <input
              type="number"
              value={residualValue}
              onChange={(e) => setResidualValue(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none"
              placeholder="Asset value at end"
            />
            <p className="text-xs text-gray-500 mt-1">
              Expected value of asset at end of lease
            </p>
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold py-4 px-6 rounded-xl hover:from-blue-700 hover:to-cyan-700 transform hover:scale-[1.02] transition-all shadow-lg hover:shadow-xl"
        >
          Calculate EMI
        </button>
      </div>
    </form>
  );
}
