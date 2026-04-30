import { NextResponse } from 'next/server';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': 'https://influencer-connect-nine.vercel.app',
};

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      ...CORS_HEADERS,
      'Access-Control-Allow-Methods': 'GET,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}

export async function GET() {
  return NextResponse.json({
    totalInfluencers: 5,
    activeCampaigns: 3,
    pendingReviews: 1,
    pendingPayments: 77000,
  }, { headers: CORS_HEADERS });
}
