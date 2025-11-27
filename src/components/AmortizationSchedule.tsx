import { useState } from 'react';
import { ScheduleEntry } from '../types/loan';
import { ChevronDown, ChevronUp, Download } from 'lucide-react';

interface AmortizationScheduleProps {
  schedule: ScheduleEntry[];
  currency?: string;
}

export default function AmortizationSchedule({ schedule, currency = '₹' }: AmortizationScheduleProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const formatCurrency = (amount: number) => {
    return `${currency}${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const displayedSchedule = showAll ? schedule : schedule.slice(0, 12);

  const downloadCSV = () => {
    const headers = ['Month', 'EMI', 'Principal', 'Interest', 'Balance'];
    const rows = schedule.map(entry => [
      entry.month,
      entry.emi,
      entry.principal,
      entry.interest,
      entry.balance
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'amortization-schedule.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Amortization Schedule</h2>
          <p className="text-sm text-gray-600 mt-1">Month-by-month payment breakdown</p>
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
        >
          {isExpanded ? (
            <>
              <ChevronUp className="w-5 h-5" />
              Hide
            </>
          ) : (
            <>
              <ChevronDown className="w-5 h-5" />
              Show
            </>
          )}
        </button>
      </div>

      {isExpanded && (
        <>
          <div className="mb-4 flex justify-between items-center">
            <p className="text-sm text-gray-600">
              Showing {displayedSchedule.length} of {schedule.length} months
            </p>
            <button
              onClick={downloadCSV}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-semibold"
            >
              <Download className="w-4 h-4" />
              Download CSV
            </button>
          </div>

          <div className="overflow-x-auto border border-gray-200 rounded-xl">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider border-b border-gray-200">
                    Month
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-bold text-gray-700 uppercase tracking-wider border-b border-gray-200">
                    EMI
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-bold text-gray-700 uppercase tracking-wider border-b border-gray-200">
                    Principal
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-bold text-gray-700 uppercase tracking-wider border-b border-gray-200">
                    Interest
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-bold text-gray-700 uppercase tracking-wider border-b border-gray-200">
                    Balance
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {displayedSchedule.map((entry, index) => (
                  <tr
                    key={entry.month}
                    className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                      {entry.month}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-blue-600 font-semibold">
                      {formatCurrency(entry.emi)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-emerald-600 font-medium">
                      {formatCurrency(entry.principal)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-orange-600 font-medium">
                      {formatCurrency(entry.interest)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-700 font-medium">
                      {formatCurrency(entry.balance)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {schedule.length > 12 && (
            <div className="mt-4 text-center">
              <button
                onClick={() => setShowAll(!showAll)}
                className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-lg transition-colors"
              >
                {showAll ? 'Show Less' : `Show All ${schedule.length} Months`}
              </button>
            </div>
          )}

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-emerald-50 rounded-lg p-4 border border-emerald-100">
              <p className="text-xs text-gray-600 font-semibold uppercase mb-1">Total Principal Paid</p>
              <p className="text-xl font-bold text-emerald-600">
                {formatCurrency(schedule.reduce((sum, entry) => sum + entry.principal, 0))}
              </p>
            </div>
            <div className="bg-orange-50 rounded-lg p-4 border border-orange-100">
              <p className="text-xs text-gray-600 font-semibold uppercase mb-1">Total Interest Paid</p>
              <p className="text-xl font-bold text-orange-600">
                {formatCurrency(schedule.reduce((sum, entry) => sum + entry.interest, 0))}
              </p>
            </div>
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
              <p className="text-xs text-gray-600 font-semibold uppercase mb-1">Total Amount Paid</p>
              <p className="text-xl font-bold text-blue-600">
                {formatCurrency(schedule.reduce((sum, entry) => sum + entry.emi, 0))}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
