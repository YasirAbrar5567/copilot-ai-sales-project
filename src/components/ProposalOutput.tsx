import { FileText, Download, Clock, DollarSign, CheckCircle2 } from 'lucide-react';
import { Proposal, Customer } from '../types';

interface ProposalOutputProps {
  proposal: Proposal | null;
  customer: Customer | null;
  onExportPDF: () => void;
}

export function ProposalOutput({ proposal, customer, onExportPDF }: ProposalOutputProps) {
  if (!proposal || !customer) {
    return (
      <div className="h-full bg-white border-l border-gray-200 flex items-center justify-center p-8">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Active Proposal</h3>
          <p className="text-sm text-gray-500">
            Create a proposal to see the detailed output here
          </p>
        </div>
      </div>
    );
  }

    return (
  <div className="h-full bg-white border-l border-gray-200">
      <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 z-10">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Proposal Document</h2>
            <p className="text-sm text-gray-500 mt-0.5">
              Generated {proposal.createdAt.toLocaleDateString()}
              {proposal.updatedAt > proposal.createdAt && (
                <span className="ml-2 text-blue-600">
                  • Updated {proposal.updatedAt.toLocaleDateString()}
                </span>
              )}
            </p>
          </div>
          <button
  onClick={() => window.print()}
  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
>
  <Download className="w-4 h-4" />
  Export PDF
</button>

        </div>
      </div>

      <div className="px-8 py-6 max-w-4xl">
        <div className="mb-8">
          <div className="text-center mb-8 pb-8 border-b border-gray-200">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Sales Proposal</h1>
            <p className="text-lg text-gray-600">{customer.name}</p>
            <p className="text-sm text-gray-500 mt-1">{customer.industry}</p>
          </div>

          <div className="bg-blue-50 border border-blue-100 rounded-lg p-6 mb-8">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Executive Summary</h2>
                <p className="text-xs text-gray-500 mt-0.5">Overview and business value</p>
              </div>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">{proposal.executiveSummary}</p>
          </div>

          <div className="mb-8">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Scope of Work</h2>
                <p className="text-xs text-gray-500 mt-0.5">Deliverables and services included</p>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <ul className="space-y-3">
                {proposal.scopeOfWork.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mb-8">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
                <DollarSign className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Investment</h2>
                <p className="text-xs text-gray-500 mt-0.5">Pricing breakdown and terms</p>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg border border-gray-200 overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Item
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Qty
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Unit Price
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {proposal.pricing.breakdown.map((line, idx) => (
                    <tr key={idx}>
                      <td className="px-6 py-4 text-sm text-gray-900">{line.item}</td>
                      <td className="px-6 py-4 text-sm text-gray-600 text-right">{line.quantity}</td>
                      <td className="px-6 py-4 text-sm text-gray-600 text-right">
                        ${line.unitPrice.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900 text-right">
                        ${line.total.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-gray-50">
                  <tr>
                    <td colSpan={3} className="px-6 py-4 text-sm font-medium text-gray-700 text-right">
                      Subtotal
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900 text-right">
                      ${proposal.pricing.basePrice.toLocaleString()}
                    </td>
                  </tr>
                  {proposal.pricing.discount > 0 && (
                    <tr>
                      <td colSpan={3} className="px-6 py-3 text-sm font-medium text-green-700 text-right">
                        Discount ({proposal.pricing.discount}%)
                      </td>
                      <td className="px-6 py-3 text-sm font-semibold text-green-700 text-right">
                        -${((proposal.pricing.basePrice * proposal.pricing.discount) / 100).toLocaleString()}
                      </td>
                    </tr>
                  )}
                  <tr className="border-t-2 border-gray-300">
                    <td colSpan={3} className="px-6 py-4 text-base font-bold text-gray-900 text-right">
                      Total Investment
                    </td>
                    <td className="px-6 py-4 text-base font-bold text-blue-600 text-right">
                      ${proposal.pricing.finalPrice.toLocaleString()}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <div className="mb-8">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Timeline</h2>
                <p className="text-xs text-gray-500 mt-0.5">Project duration and milestones</p>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <p className="text-sm text-gray-700">
                <span className="font-medium">Estimated Duration:</span> {proposal.timeline}
              </p>
              <p className="text-xs text-gray-500 mt-2">
                Detailed project plan and milestones will be provided upon agreement.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-100">
            <h3 className="font-semibold text-gray-900 mb-2">Next Steps</h3>
            <ol className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="font-semibold text-blue-600">1.</span>
                <span>Review this proposal with your stakeholders</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-semibold text-blue-600">2.</span>
                <span>Schedule a call to discuss questions or modifications</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-semibold text-blue-600">3.</span>
                <span>Sign the agreement to begin implementation</span>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
