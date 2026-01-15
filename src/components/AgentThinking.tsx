import { CheckCircle2, Circle, Loader2 } from 'lucide-react';
import { ThinkingStep } from '../types';

interface AgentThinkingProps {
  steps: ThinkingStep[];
}

export function AgentThinking({ steps }: AgentThinkingProps) {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-100 p-4 space-y-3">
      <div className="flex items-center gap-2 mb-2">
        <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />
        <span className="text-xs font-semibold text-blue-900 uppercase tracking-wide">Agent Reasoning</span>
      </div>

      {steps.map((step) => (
        <div key={step.id} className="flex items-start gap-3">
          <div className="mt-0.5">
            {step.status === 'complete' ? (
              <CheckCircle2 className="w-4 h-4 text-green-600" />
            ) : step.status === 'in-progress' ? (
              <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />
            ) : (
              <Circle className="w-4 h-4 text-gray-300" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className={`text-sm font-medium ${
              step.status === 'complete' ? 'text-gray-900' :
              step.status === 'in-progress' ? 'text-blue-900' :
              'text-gray-500'
            }`}>
              {step.label}
            </div>
            {step.detail && (
              <div className="text-xs text-gray-600 mt-1 leading-relaxed">
                {step.detail}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
