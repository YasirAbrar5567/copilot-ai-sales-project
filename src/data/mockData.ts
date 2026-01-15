import { Customer, PricingApproval, ProposalTemplate } from '../types';

export const mockCustomers: Customer[] = [
  {
    id: 'cust-001',
    name: 'Acme Corporation',
    industry: 'Manufacturing',
    dealStage: 'Proposal',
    annualRevenue: 50000000,
    employees: 450,
    contactName: 'Sarah Chen',
    contactEmail: 'sarah.chen@acmecorp.com',
    pastDeals: [
      {
        product: 'Enterprise CRM Platform',
        value: 125000,
        date: '2023-06-15',
        status: 'Closed Won'
      },
      {
        product: 'Analytics Dashboard',
        value: 45000,
        date: '2024-02-20',
        status: 'Closed Won'
      }
    ]
  },
  {
    id: 'cust-002',
    name: 'Global Financial Services Inc.',
    industry: 'Financial Services',
    dealStage: 'Discovery',
    annualRevenue: 250000000,
    employees: 2100,
    contactName: 'Michael Rodriguez',
    contactEmail: 'm.rodriguez@gfsinc.com',
    pastDeals: []
  },
  {
    id: 'cust-003',
    name: 'TechStart Innovations',
    industry: 'Technology',
    dealStage: 'Negotiation',
    annualRevenue: 15000000,
    employees: 120,
    contactName: 'Emily Watson',
    contactEmail: 'emily@techstart.io',
    pastDeals: [
      {
        product: 'Marketing Automation Suite',
        value: 32000,
        date: '2024-01-10',
        status: 'Closed Won'
      }
    ]
  }
];

export const pricingApprovals: Record<string, PricingApproval> = {
  'account-executive': {
    role: 'Account Executive',
    minDiscount: 0,
    maxDiscount: 15,
    maxDealSize: 100000
  },
  'sales-manager': {
    role: 'Sales Manager',
    minDiscount: 0,
    maxDiscount: 25,
    maxDealSize: 500000
  },
  'vp-sales': {
    role: 'VP of Sales',
    minDiscount: 0,
    maxDiscount: 35,
    maxDealSize: 2000000
  }
};

export const proposalTemplates: ProposalTemplate[] = [
  {
    id: 'template-enterprise',
    name: 'Enterprise Digital Transformation',
    description: 'Comprehensive solution for large-scale enterprise modernization',
    defaultTimeline: '6-9 months'
  },
  {
    id: 'template-smb',
    name: 'SMB Growth Accelerator',
    description: 'Streamlined package for small to mid-size businesses',
    defaultTimeline: '3-4 months'
  },
  {
    id: 'template-saas',
    name: 'SaaS Platform Implementation',
    description: 'Cloud-based software deployment and integration',
    defaultTimeline: '4-6 months'
  },
  {
    id: 'template-analytics',
    name: 'Analytics & Business Intelligence',
    description: 'Data-driven insights and reporting infrastructure',
    defaultTimeline: '2-3 months'
  }
];

export const productCatalog = [
  { name: 'Core Platform License', basePrice: 50000, category: 'Software' },
  { name: 'Advanced Analytics Module', basePrice: 25000, category: 'Add-on' },
  { name: 'Integration Services', basePrice: 15000, category: 'Services' },
  { name: 'Training & Onboarding', basePrice: 8000, category: 'Services' },
  { name: 'Premium Support (Annual)', basePrice: 12000, category: 'Support' },
  { name: 'Custom Development Hours', basePrice: 150, category: 'Services' }
];
