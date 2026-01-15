import { ThinkingStep, Proposal, Customer, ProposalTemplate, PricingApproval, PricingLineItem } from '../types';
import { mockCustomers, proposalTemplates, pricingApprovals, productCatalog } from '../data/mockData';

export const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export function extractCustomerIntent(userMessage: string): {
  customerName?: string;
  requestType?: string;
  priceChange?: number;
  scopeChange?: string;
} {
  const lowerMessage = userMessage.toLowerCase();

  const customerMatch = mockCustomers.find(c =>
    lowerMessage.includes(c.name.toLowerCase())
  );

  let requestType = 'new-proposal';
  if (lowerMessage.includes('reduce') || lowerMessage.includes('lower') || lowerMessage.includes('decrease')) {
    requestType = 'reduce-price';
  } else if (lowerMessage.includes('increase') || lowerMessage.includes('add') || lowerMessage.includes('expand')) {
    requestType = 'expand-scope';
  } else if (lowerMessage.includes('update') || lowerMessage.includes('modify') || lowerMessage.includes('change')) {
    requestType = 'modify-proposal';
  }

  const priceMatch = lowerMessage.match(/(\d+)%|(\d+)\s*k|(\d+),?(\d+)/);
  let priceChange: number | undefined;
  if (priceMatch) {
    if (priceMatch[1]) {
      priceChange = parseInt(priceMatch[1]);
    } else if (priceMatch[2]) {
      priceChange = parseInt(priceMatch[2]) * 1000;
    } else if (priceMatch[3]) {
      priceChange = parseInt(priceMatch[3] + (priceMatch[4] || ''));
    }
  }

  return {
    customerName: customerMatch?.name,
    requestType,
    priceChange,
    scopeChange: lowerMessage.includes('training') ? 'training' : undefined
  };
}

export async function* generateProposalWithSteps(
  userMessage: string,
  currentProposal: Proposal | null,
  currentCustomer: Customer | null
): AsyncGenerator<{ step?: ThinkingStep; proposal?: Proposal; customer?: Customer; template?: ProposalTemplate; response?: string }> {

  const intent = extractCustomerIntent(userMessage);

  yield {
    step: {
      id: 'step-1',
      label: 'Analyzing request',
      status: 'in-progress',
      detail: 'Parsing user intent and extracting key requirements'
    }
  };
  await delay(800);

  yield {
    step: {
      id: 'step-1',
      label: 'Analyzing request',
      status: 'complete',
      detail: `Detected: ${intent.requestType} for ${intent.customerName || 'customer'}`
    }
  };

  let customer = currentCustomer;
  if (intent.customerName && (!customer || customer.name !== intent.customerName)) {
    yield {
      step: {
        id: 'step-2',
        label: 'Fetching CRM context',
        status: 'in-progress',
        detail: `Retrieving data for ${intent.customerName}`
      }
    };
    await delay(1000);

    customer = mockCustomers.find(c => c.name === intent.customerName) || mockCustomers[0];

    yield {
      step: {
        id: 'step-2',
        label: 'Fetching CRM context',
        status: 'complete',
        detail: `Retrieved: ${customer.name} | ${customer.industry} | ${customer.dealStage} stage`
      },
      customer
    };
  }

  if (intent.requestType === 'new-proposal' && customer) {
    yield {
      step: {
        id: 'step-3',
        label: 'Selecting proposal template',
        status: 'in-progress',
        detail: 'Matching template to customer profile and industry'
      }
    };
    await delay(900);

    const template = customer.annualRevenue > 100000000
      ? proposalTemplates[0]
      : customer.industry === 'Technology'
      ? proposalTemplates[2]
      : proposalTemplates[1];

    yield {
      step: {
        id: 'step-3',
        label: 'Selecting proposal template',
        status: 'complete',
        detail: `Selected: ${template.name}`
      },
      template
    };

    yield {
      step: {
        id: 'step-4',
        label: 'Checking pricing approvals',
        status: 'in-progress',
        detail: 'Validating discount authority and deal size limits'
      }
    };
    await delay(700);

    const approval = pricingApprovals['sales-manager'];

    yield {
      step: {
        id: 'step-4',
        label: 'Checking pricing approvals',
        status: 'complete',
        detail: `Approval level: ${approval.role} (up to ${approval.maxDiscount}% discount, $${approval.maxDealSize.toLocaleString()} deal size)`
      }
    };

    yield {
      step: {
        id: 'step-5',
        label: 'Drafting proposal',
        status: 'in-progress',
        detail: 'Generating executive summary, scope, pricing, and timeline'
      }
    };
    await delay(1200);

    const proposal = generateProposal(customer, template);

    yield {
      step: {
        id: 'step-5',
        label: 'Drafting proposal',
        status: 'complete',
        detail: `Proposal ready: $${proposal.pricing.finalPrice.toLocaleString()} | ${proposal.timeline}`
      },
      proposal,
      response: `I've created a comprehensive proposal for ${customer.name}. The proposal includes a ${template.name.toLowerCase()} approach tailored to their ${customer.industry.toLowerCase()} needs, with a total value of $${proposal.pricing.finalPrice.toLocaleString()}.`
    };
  } else if (intent.requestType === 'reduce-price' && currentProposal) {
    yield {
      step: {
        id: 'step-3',
        label: 'Checking pricing approvals',
        status: 'in-progress',
        detail: 'Validating discount authority for price reduction'
      }
    };
    await delay(800);

    const requestedDiscount = intent.priceChange || 20;
    const approval = pricingApprovals['sales-manager'];
    const needsEscalation = requestedDiscount > approval.maxDiscount;

    yield {
      step: {
        id: 'step-3',
        label: 'Checking pricing approvals',
        status: 'complete',
        detail: needsEscalation
          ? `⚠️ ${requestedDiscount}% discount requires VP approval (limit: ${approval.maxDiscount}%)`
          : `✓ ${requestedDiscount}% discount approved within authority`
      }
    };

    yield {
      step: {
        id: 'step-4',
        label: 'Updating proposal',
        status: 'in-progress',
        detail: 'Recalculating pricing with new discount'
      }
    };
    await delay(700);

    const updatedProposal = {
      ...currentProposal,
      pricing: {
        ...currentProposal.pricing,
        discount: Math.min(requestedDiscount, approval.maxDiscount),
        finalPrice: currentProposal.pricing.basePrice * (1 - Math.min(requestedDiscount, approval.maxDiscount) / 100)
      },
      updatedAt: new Date()
    };

    yield {
      step: {
        id: 'step-4',
        label: 'Updating proposal',
        status: 'complete',
        detail: `New price: $${updatedProposal.pricing.finalPrice.toLocaleString()} (${updatedProposal.pricing.discount}% discount)`
      },
      proposal: updatedProposal,
      response: needsEscalation
        ? `I've applied the maximum discount I can approve (${approval.maxDiscount}%), reducing the price to $${updatedProposal.pricing.finalPrice.toLocaleString()}. For a ${requestedDiscount}% discount, we'll need VP approval. Would you like me to escalate this request?`
        : `I've updated the proposal with a ${requestedDiscount}% discount. The new total is $${updatedProposal.pricing.finalPrice.toLocaleString()}.`
    };
  } else if (intent.requestType === 'expand-scope' && currentProposal) {
    yield {
      step: {
        id: 'step-3',
        label: 'Analyzing scope change',
        status: 'in-progress',
        detail: 'Identifying additional services and pricing'
      }
    };
    await delay(900);

    const additionalItem: PricingLineItem = {
      item: 'Enhanced Training Package',
      quantity: 1,
      unitPrice: 12000,
      total: 12000
    };

    const updatedProposal = {
      ...currentProposal,
      scopeOfWork: [...currentProposal.scopeOfWork, 'Comprehensive on-site training program (2 weeks)', 'Customized training materials and documentation'],
      pricing: {
        ...currentProposal.pricing,
        basePrice: currentProposal.pricing.basePrice + additionalItem.total,
        finalPrice: (currentProposal.pricing.basePrice + additionalItem.total) * (1 - currentProposal.pricing.discount / 100),
        breakdown: [...currentProposal.pricing.breakdown, additionalItem]
      },
      updatedAt: new Date()
    };

    yield {
      step: {
        id: 'step-3',
        label: 'Analyzing scope change',
        status: 'complete',
        detail: `Added: ${additionalItem.item} (+$${additionalItem.total.toLocaleString()})`
      }
    };

    yield {
      step: {
        id: 'step-4',
        label: 'Updating proposal',
        status: 'in-progress',
        detail: 'Recalculating timeline and pricing'
      }
    };
    await delay(700);

    yield {
      step: {
        id: 'step-4',
        label: 'Updating proposal',
        status: 'complete',
        detail: `New total: $${updatedProposal.pricing.finalPrice.toLocaleString()}`
      },
      proposal: updatedProposal,
      response: `I've expanded the scope to include enhanced training services. The updated proposal now totals $${updatedProposal.pricing.finalPrice.toLocaleString()}.`
    };
  } else {
    yield {
      response: "I can help you create or modify sales proposals. Try saying 'Create a proposal for Acme Corporation' or 'Reduce the price by 15%'."
    };
  }
}

function generateProposal(customer: Customer, template: ProposalTemplate): Proposal {
  const basePrice = customer.annualRevenue > 100000000 ? 250000 : customer.annualRevenue > 20000000 ? 150000 : 75000;
  const discount = customer.pastDeals.length > 0 ? 10 : 0;

  const breakdown: PricingLineItem[] = [
    { item: 'Core Platform License', quantity: 1, unitPrice: basePrice * 0.5, total: basePrice * 0.5 },
    { item: 'Implementation Services', quantity: 1, unitPrice: basePrice * 0.3, total: basePrice * 0.3 },
    { item: 'Training & Support', quantity: 1, unitPrice: basePrice * 0.2, total: basePrice * 0.2 }
  ];

  return {
    id: `prop-${Date.now()}`,
    customerId: customer.id,
    templateId: template.id,
    executiveSummary: `This proposal outlines a ${template.name.toLowerCase()} solution designed specifically for ${customer.name}. Based on our analysis of your ${customer.industry.toLowerCase()} operations and ${customer.pastDeals.length > 0 ? 'our successful partnership history' : 'your growth objectives'}, we recommend a comprehensive approach that will deliver measurable business value.`,
    scopeOfWork: [
      `Complete ${template.name} implementation`,
      'System integration with existing infrastructure',
      'Data migration and validation services',
      'User training and change management',
      'Ongoing technical support and maintenance'
    ],
    pricing: {
      basePrice,
      discount,
      finalPrice: basePrice * (1 - discount / 100),
      breakdown
    },
    timeline: template.defaultTimeline,
    createdAt: new Date(),
    updatedAt: new Date()
  };
}
