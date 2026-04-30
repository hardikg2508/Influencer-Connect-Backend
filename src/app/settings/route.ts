import { NextResponse } from 'next/server';

const settings = {
  agencyName: 'Influencer Connect',
  email: 'admin@agency.com',
  currency: 'INR',
};

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': 'https://influencer-connect-nine.vercel.app',
};

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      ...CORS_HEADERS,
      'Access-Control-Allow-Methods': 'GET,PUT,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}

export async function GET() {
  return NextResponse.json(settings, { headers: CORS_HEADERS });
}
