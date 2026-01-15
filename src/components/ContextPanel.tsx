import { Building2, TrendingUp, Users, FileText, Shield, DollarSign } from 'lucide-react';
import { AgentContext } from '../types';
import { pricingApprovals } from '../data/mockData';

interface ContextPanelProps {
  context: AgentContext;
}

export function ContextPanel({ context }: ContextPanelProps) {
  const { customer, pricingApproval, selectedTemplate } = context;

  return (
    <div className="h-full bg-gray-50 border-l border-gray-200 overflow-y-auto">
      <div className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-1">Enterprise Context</h2>
        <p className="text-sm text-gray-500">Real-time CRM and approval data</p>
      </div>

      {customer ? (
        <div className="px-6 pb-6 space-y-6">
          <div className="bg-white rounded-lg border border-gray-200 p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <Building2 className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{customer.name}</h3>
                <p className="text-xs text-gray-500">CRM Record</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Industry</span>
                <span className="text-sm font-medium text-gray-900">{customer.industry}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Deal Stage</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {customer.dealStage}
                </span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Annual Revenue</span>
                <span className="text-sm font-medium text-gray-900">
                  ${(customer.annualRevenue / 1000000).toFixed(1)}M
                </span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Employees</span>
                <span className="text-sm font-medium text-gray-900">{customer.employees.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-gray-600">Contact</span>
                <span className="text-sm font-medium text-gray-900">{customer.contactName}</span>
              </div>
            </div>

            {customer.pastDeals.length > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                    Past Deals
                  </span>
                </div>
                <div className="space-y-2">
                  {customer.pastDeals.map((deal, idx) => (
                    <div key={idx} className="bg-gray-50 rounded p-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{deal.product}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{deal.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold text-gray-900">
                            ${(deal.value / 1000).toFixed(0)}k
                          </p>
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800 mt-1">
                            {deal.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                <Shield className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Pricing Approval</h3>
                <p className="text-xs text-gray-500">Current Authority Level</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Role</span>
                <span className="text-sm font-medium text-gray-900">{pricingApproval.role}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Max Discount</span>
                <span className="text-sm font-semibold text-green-600">{pricingApproval.maxDiscount}%</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-gray-600">Deal Size Limit</span>
                <span className="text-sm font-medium text-gray-900">
                  ${(pricingApproval.maxDealSize / 1000).toFixed(0)}k
                </span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-500 leading-relaxed">
                Higher discounts require escalation to {pricingApprovals['vp-sales'].role}
              </p>
            </div>
          </div>

          {selectedTemplate && (
            <div className="bg-white rounded-lg border border-gray-200 p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Selected Template</h3>
                  <p className="text-xs text-gray-500">Proposal Framework</p>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-gray-900 mb-1">{selectedTemplate.name}</p>
                  <p className="text-xs text-gray-600 leading-relaxed">{selectedTemplate.description}</p>
                </div>
                <div className="flex items-center justify-between py-2 border-t border-gray-100">
                  <span className="text-sm text-gray-600">Timeline</span>
                  <span className="text-sm font-medium text-gray-900">{selectedTemplate.defaultTimeline}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="px-6 pb-6">
          <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-gray-400" />
            </div>
            <p className="text-sm text-gray-500">No customer selected</p>
            <p className="text-xs text-gray-400 mt-1">Start a conversation to load CRM data</p>
          </div>
        </div>
      )}
    </div>
  );
}
