import { NextRequest, NextResponse } from 'next/server';

let campaigns: any[] = [
  {
    id: 'c-1',
    title: 'Summer Glow Collection',
    brandName: 'Lakme India',
    status: 'ACTIVE',
    totalBudget: 250000,
    targetPlatforms: 'Instagram, YouTube',
    campaignInfluencers: [
      {
        id: 'ci-1',
        stage: 'CONTENT_REVIEW',
        agreedRateINR: 35000,
        influencerProfile: { firstName: 'Jane', lastName: 'Doe', displayName: 'Jane Doe' },
      },
      {
        id: 'ci-2',
        stage: 'APPROVED',
        agreedRateINR: 28000,
        influencerProfile: { firstName: 'Riya', lastName: 'Sharma', displayName: 'Riya Sharma' },
      },
    ],
  },
  {
    id: 'c-2',
    title: 'Fit & Fresh Campaign',
    brandName: 'Mamaearth',
    status: 'ACTIVE',
    totalBudget: 180000,
    targetPlatforms: 'Instagram',
    campaignInfluencers: [
      {
        id: 'ci-3',
        stage: 'CONTENT_CREATION',
        agreedRateINR: 28000,
        influencerProfile: { firstName: 'Jane', lastName: 'Doe', displayName: 'Jane Doe' },
      },
      {
        id: 'ci-4',
        stage: 'CAMPAIGN_START',
        agreedRateINR: 22000,
        influencerProfile: { firstName: 'Arjun', lastName: 'Mehta', displayName: 'Arjun Mehta' },
      },
    ],
  },
  {
    id: 'c-3',
    title: 'Festive Wardrobe Haul',
    brandName: 'Myntra',
    status: 'ACTIVE',
    totalBudget: 320000,
    targetPlatforms: 'YouTube, Instagram',
    campaignInfluencers: [
      {
        id: 'ci-5',
        stage: 'OFFERED',
        agreedRateINR: 42000,
        influencerProfile: { firstName: 'Jane', lastName: 'Doe', displayName: 'Jane Doe' },
      },
      {
        id: 'ci-6',
        stage: 'ACCEPTED',
        agreedRateINR: 38000,
        influencerProfile: { firstName: 'Priya', lastName: 'Nair', displayName: 'Priya Nair' },
      },
      {
        id: 'ci-7',
        stage: 'PAYMENT_PENDING',
        agreedRateINR: 55000,
        influencerProfile: { firstName: 'Kabir', lastName: 'Singh', displayName: 'Kabir Singh' },
      },
    ],
  },
  {
    id: 'c-4',
    title: 'Tech Unboxing Series',
    brandName: 'boAt Lifestyle',
    status: 'DRAFT',
    totalBudget: 120000,
    targetPlatforms: 'YouTube',
    campaignInfluencers: [],
  },
];

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': 'https://influencer-connect-nine.vercel.app',
};

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      ...CORS_HEADERS,
      'Access-Control-Allow-Methods': 'GET,POST,PUT,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}

export async function GET() {
  return NextResponse.json(campaigns, { headers: CORS_HEADERS });
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const { title, brandName, status, totalBudget, targetPlatforms, campaignInfluencers } = data;

    const newCampaign = {
      id: `c-${Date.now()}`,
      title: title || 'Untitled Campaign',
      brandName: brandName || 'Unknown Brand',
      status: status || 'DRAFT',
      totalBudget: totalBudget ? Number(totalBudget) : null,
      targetPlatforms: targetPlatforms || '',
      campaignInfluencers: campaignInfluencers || [],
    };

    campaigns.unshift(newCampaign);

    return NextResponse.json(newCampaign, { status: 201, headers: CORS_HEADERS });
  } catch (error) {
    return NextResponse.json({ message: 'Invalid request' }, { status: 400, headers: CORS_HEADERS });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const data = await req.json();
    const { id, title, brandName, status, totalBudget, targetPlatforms, campaignInfluencers } = data;

    const campaignIndex = campaigns.findIndex((c) => c.id === id);
    if (campaignIndex === -1) {
      return NextResponse.json({ message: 'Campaign not found' }, { status: 404, headers: CORS_HEADERS });
    }

    campaigns[campaignIndex] = {
      ...campaigns[campaignIndex],
      title: title ?? campaigns[campaignIndex].title,
      brandName: brandName ?? campaigns[campaignIndex].brandName,
      status: status ?? campaigns[campaignIndex].status,
      totalBudget: totalBudget !== undefined ? Number(totalBudget) : campaigns[campaignIndex].totalBudget,
      targetPlatforms: targetPlatforms ?? campaigns[campaignIndex].targetPlatforms,
      campaignInfluencers: campaignInfluencers ?? campaigns[campaignIndex].campaignInfluencers,
    };

    return NextResponse.json(campaigns[campaignIndex], { headers: CORS_HEADERS });
  } catch (error) {
    return NextResponse.json({ message: 'Invalid request' }, { status: 400, headers: CORS_HEADERS });
  }
}
