import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    agencyName: 'InfluencerConnect Agency',
    email: 'admin@agency.com',
    phone: '+91 98765 43210',
    website: 'https://influencerconnect.in',
    gstNumber: '27AABCU9603R1ZN',
    address: '12th Floor, One BKC, Bandra Kurla Complex, Mumbai - 400051',
    defaultCurrency: 'INR',
    defaultPaymentTerms: 30,
    notificationsEnabled: true,
  });
}
