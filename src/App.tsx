import { useState, useEffect } from 'react';
import { ChatInterface } from './components/ChatInterface';
import { ContextPanel } from './components/ContextPanel';
import { ProposalOutput } from './components/ProposalOutput';
import { Message, ThinkingStep, AgentContext, Proposal, Customer, ProposalTemplate } from './types';
import { generateProposalWithSteps } from './utils/agent';
import { pricingApprovals } from './data/mockData';
import { Bot } from 'lucide-react';

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [context, setContext] = useState<AgentContext>({
    customer: null,
    pricingApproval: pricingApprovals['sales-manager'],
    selectedTemplate: null,
    activeProposal: null
  });

  const handleSendMessage = async (userMessage: string) => {
    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: userMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setIsProcessing(true);

    const thinkingSteps: ThinkingStep[] = [];
    let agentResponse = '';
    let updatedProposal: Proposal | null = context.activeProposal;
    let updatedCustomer: Customer | null = context.customer;
    let updatedTemplate: ProposalTemplate | null = context.selectedTemplate;

    try {
      const generator = generateProposalWithSteps(
        userMessage,
        context.activeProposal,
        context.customer
      );

      for await (const result of generator) {
        if (result.step) {
          const existingIndex = thinkingSteps.findIndex(s => s.id === result.step!.id);
          if (existingIndex >= 0) {
            thinkingSteps[existingIndex] = result.step;
          } else {
            thinkingSteps.push(result.step);
          }

          setMessages(prev => {
            const withoutAgent = prev.filter(m => m.role !== 'agent' || m.content !== '');
            return [
              ...withoutAgent,
              {
                id: `thinking-${Date.now()}`,
                role: 'agent' as const,
                content: '',
                timestamp: new Date(),
                thinkingSteps: [...thinkingSteps]
              }
            ];
          });
        }

        if (result.proposal) {
          updatedProposal = result.proposal;
        }

        if (result.customer) {
          updatedCustomer = result.customer;
        }

        if (result.template) {
          updatedTemplate = result.template;
        }

        if (result.response) {
          agentResponse = result.response;
        }
      }

      setContext({
        customer: updatedCustomer,
        pricingApproval: pricingApprovals['sales-manager'],
        selectedTemplate: updatedTemplate,
        activeProposal: updatedProposal
      });

      const agentMsg: Message = {
        id: `msg-${Date.now()}-agent`,
        role: 'agent',
        content: agentResponse,
        timestamp: new Date(),
        thinkingSteps: thinkingSteps.length > 0 ? thinkingSteps : undefined
      };

      setMessages(prev => {
        const withoutThinking = prev.filter(m => m.content !== '');
        return [...withoutThinking, agentMsg];
      });
    } catch (error) {
      console.error('Error processing message:', error);
      const errorMsg: Message = {
        id: `msg-${Date.now()}-error`,
        role: 'agent',
        content: 'I encountered an error processing your request. Please try again.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsProcessing(false);
    }
  };
const handleExportPDF = async () => {
  const element = document.getElementById('proposal-pdf');
  if (!element) return;

  // Load libraries from CDN (Bolt-safe)
  const html2canvas = (await import('https://cdn.skypack.dev/html2canvas')).default;
  const jsPDFModule = await import('https://cdn.skypack.dev/jspdf');
  const jsPDF = jsPDFModule.jsPDF;

  const canvas = await html2canvas(element, { scale: 2 });
  const imgData = canvas.toDataURL('image/png');

  const pdf = new jsPDF('p', 'mm', 'a4');
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

  pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
  pdf.save('Sales_Proposal.pdf');
};


  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <header className="bg-white border-b border-gray-200 px-6 py-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-gray-900">Enterprise Sales Copilot</h1>
            <p className="text-xs text-gray-500">AI-powered proposal generation and management</p>
          </div>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-12">
        <div className="col-span-4 border-r border-gray-200 overflow-y-auto">
          <ChatInterface
            messages={messages}
            onSendMessage={handleSendMessage}
            isProcessing={isProcessing}
          />
        </div>

        <div className="col-span-3 overflow-y-auto">
          <ContextPanel context={context} />
        </div>

        <div className="col-span-5 overflow-y-auto">
          <div id="proposal-pdf">
  <ProposalOutput
    proposal={context.activeProposal}
    customer={context.customer}
    onExportPDF={handleExportPDF}
  />
</div>
        </div>
      </div>
    </div>
  );
}

export default App;
