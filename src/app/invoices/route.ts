import { NextResponse } from 'next/server';

const invoices = [
  { id: 'INV-001', brand: 'Lakme India', amount: 35000, status: 'PAID', date: '2024-05-01' },
  { id: 'INV-002', brand: 'Mamaearth', amount: 28000, status: 'PENDING', date: '2024-05-15' },
];

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': 'https://influencer-connect-nine.vercel.app',
};

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      ...CORS_HEADERS,
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}

export async function GET() {
  return NextResponse.json(invoices, { headers: CORS_HEADERS });
}
