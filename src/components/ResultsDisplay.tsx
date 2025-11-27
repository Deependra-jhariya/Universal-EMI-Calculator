import { EMIResult } from '../types/loan';
import { TrendingUp, DollarSign, PiggyBank, Calendar } from 'lucide-react';

interface ResultsDisplayProps {
  result: EMIResult;
  currency?: string;
}

export default function ResultsDisplay({ result, currency = '₹' }: ResultsDisplayProps) {
  const formatCurrency = (amount: number) => {
    return `${currency}${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const interestPercentage = ((result.totalInterest / result.effectivePrincipal) * 100).toFixed(2);

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">EMI Calculation Results</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-blue-500 p-2 rounded-lg">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
              Monthly EMI
            </h3>
          </div>
          <p className="text-4xl font-bold text-blue-600">{formatCurrency(result.emi)}</p>
          <p className="text-sm text-gray-600 mt-2">Per month payment</p>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 border-2 border-emerald-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-emerald-500 p-2 rounded-lg">
              <PiggyBank className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
              Principal Amount
            </h3>
          </div>
          <p className="text-4xl font-bold text-emerald-600">{formatCurrency(result.effectivePrincipal)}</p>
          <p className="text-sm text-gray-600 mt-2">Loan amount</p>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border-2 border-orange-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-orange-500 p-2 rounded-lg">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
              Total Interest
            </h3>
          </div>
          <p className="text-4xl font-bold text-orange-600">{formatCurrency(result.totalInterest)}</p>
          <p className="text-sm text-gray-600 mt-2">{interestPercentage}% of principal</p>
        </div>

        <div className="bg-gradient-to-br from-violet-50 to-fuchsia-50 rounded-xl p-6 border-2 border-violet-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-violet-500 p-2 rounded-lg">
              <DollarSign className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
              Total Payable
            </h3>
          </div>
          <p className="text-4xl font-bold text-violet-600">{formatCurrency(result.totalPayable)}</p>
          <p className="text-sm text-gray-600 mt-2">Principal + Interest</p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-6 border border-gray-200">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Payment Breakdown</h3>
        <div className="relative h-12 bg-white rounded-lg overflow-hidden shadow-inner">
          <div
            className="absolute left-0 top-0 h-full bg-gradient-to-r from-emerald-400 to-emerald-500 flex items-center justify-center text-white font-bold text-sm"
            style={{ width: `${(result.effectivePrincipal / result.totalPayable) * 100}%` }}
          >
            {((result.effectivePrincipal / result.totalPayable) * 100).toFixed(1)}%
          </div>
          <div
            className="absolute right-0 top-0 h-full bg-gradient-to-r from-orange-400 to-orange-500 flex items-center justify-center text-white font-bold text-sm"
            style={{ width: `${(result.totalInterest / result.totalPayable) * 100}%` }}
          >
            {((result.totalInterest / result.totalPayable) * 100).toFixed(1)}%
          </div>
        </div>
        <div className="flex justify-between mt-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-emerald-500 rounded"></div>
            <span className="text-sm text-gray-700">Principal</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-orange-500 rounded"></div>
            <span className="text-sm text-gray-700">Interest</span>
          </div>
        </div>
      </div>

      <div className="mt-6 p-5 bg-blue-50 border-l-4 border-blue-500 rounded-lg">
        <p className="text-sm text-gray-700">
          <span className="font-bold">Tenure:</span> {result.schedule.length} months •
          <span className="font-bold ml-3">Total Payments:</span> {result.schedule.length} •
          <span className="font-bold ml-3">First Payment:</span> {formatCurrency(result.schedule[0]?.emi || 0)}
        </p>
      </div>
    </div>
  );
}
