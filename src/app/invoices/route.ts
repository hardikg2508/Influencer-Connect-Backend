import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json([
    {
      id: 'inv-1',
      invoiceNumber: 'INV-2026-001',
      status: 'PAID',
      totalAmountINR: 35000,
      dueDate: '2026-04-15T00:00:00Z',
      influencerProfile: { displayName: 'Jane Doe' },
      campaignInfluencer: { campaign: { title: 'Summer Glow Collection' } },
    },
    {
      id: 'inv-2',
      invoiceNumber: 'INV-2026-002',
      status: 'SENT',
      totalAmountINR: 28000,
      dueDate: '2026-05-10T00:00:00Z',
      influencerProfile: { displayName: 'Riya Sharma' },
      campaignInfluencer: { campaign: { title: 'Summer Glow Collection' } },
    },
    {
      id: 'inv-3',
      invoiceNumber: 'INV-2026-003',
      status: 'GENERATED',
      totalAmountINR: 42000,
      dueDate: '2026-05-20T00:00:00Z',
      influencerProfile: { displayName: 'Kabir Singh' },
      campaignInfluencer: { campaign: { title: 'Festive Wardrobe Haul' } },
    },
    {
      id: 'inv-4',
      invoiceNumber: 'INV-2026-004',
      status: 'OVERDUE',
      totalAmountINR: 22000,
      dueDate: '2026-04-01T00:00:00Z',
      influencerProfile: { displayName: 'Arjun Mehta' },
      campaignInfluencer: { campaign: { title: 'Fit & Fresh Campaign' } },
    },
    {
      id: 'inv-5',
      invoiceNumber: 'INV-2026-005',
      status: 'PAYMENT_PENDING',
      totalAmountINR: 55000,
      dueDate: '2026-05-30T00:00:00Z',
      influencerProfile: { displayName: 'Kabir Singh' },
      campaignInfluencer: { campaign: { title: 'Festive Wardrobe Haul' } },
    },
  ]);
}
