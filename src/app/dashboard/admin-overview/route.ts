import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    totalInfluencers: 5,
    activeCampaigns: 3,
    pendingReviews: 1,
    pendingPayments: 77000,
  });
}
