export interface Message {
  id: string;
  role: 'user' | 'agent';
  content: string;
  timestamp: Date;
  thinkingSteps?: ThinkingStep[];
}

export interface ThinkingStep {
  id: string;
  label: string;
  status: 'pending' | 'in-progress' | 'complete';
  detail?: string;
}

export interface Customer {
  id: string;
  name: string;
  industry: string;
  dealStage: 'Discovery' | 'Proposal' | 'Negotiation' | 'Closed Won' | 'Closed Lost';
  annualRevenue: number;
  employees: number;
  pastDeals: PastDeal[];
  contactName: string;
  contactEmail: string;
}

export interface PastDeal {
  product: string;
  value: number;
  date: string;
  status: string;
}

export interface PricingApproval {
  role: string;
  minDiscount: number;
  maxDiscount: number;
  maxDealSize: number;
}

export interface ProposalTemplate {
  id: string;
  name: string;
  description: string;
  defaultTimeline: string;
}

export interface Proposal {
  id: string;
  customerId: string;
  templateId: string;
  executiveSummary: string;
  scopeOfWork: string[];
  pricing: PricingDetail;
  timeline: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PricingDetail {
  basePrice: number;
  discount: number;
  finalPrice: number;
  breakdown: PricingLineItem[];
}

export interface PricingLineItem {
  item: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface AgentContext {
  customer: Customer | null;
  pricingApproval: PricingApproval;
  selectedTemplate: ProposalTemplate | null;
  activeProposal: Proposal | null;
}
