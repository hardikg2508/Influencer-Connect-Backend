import { NextRequest, NextResponse } from 'next/server';

let campaigns: any[] = [
  {
    id: 'c-1',
    title: 'Summer Glow Collection',
    description: 'A summer collection campaign focused on skincare and lifestyle.',
    brandName: 'Lakme India',
    status: 'ACTIVE',
    totalBudget: 250000,
    targetPlatforms: 'Instagram, YouTube',
    deliverables: ['Instagram Reel', 'Instagram Story', 'YouTube Short'],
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
    description: 'Promoting healthy living and organic products.',
    brandName: 'Mamaearth',
    status: 'ACTIVE',
    totalBudget: 180000,
    targetPlatforms: 'Instagram',
    deliverables: ['Instagram Reel', 'Collab Reel'],
    campaignInfluencers: [
      {
        id: 'ci-3',
        stage: 'CONTENT_CREATION',
        agreedRateINR: 28000,
        influencerProfile: { firstName: 'Jane', lastName: 'Doe', displayName: 'Jane Doe' },
      },
      {
        id: 'ci-4',
        stage: 'CONTENT_CREATION',
        agreedRateINR: 22000,
        influencerProfile: { firstName: 'Arjun', lastName: 'Mehta', displayName: 'Arjun Mehta' },
      },
    ],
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
    const { title, description, brandName, status, totalBudget, targetPlatforms, deliverables, campaignInfluencers } = data;

    const newCampaign = {
      id: `c-${Date.now()}`,
      title: title || 'Untitled Campaign',
      description: description || '',
      brandName: brandName || 'Unknown Brand',
      status: status || 'DRAFT',
      totalBudget: totalBudget ? Number(totalBudget) : null,
      targetPlatforms: targetPlatforms || '',
      deliverables: Array.isArray(deliverables) ? deliverables : [],
      campaignInfluencers: Array.isArray(campaignInfluencers) ? campaignInfluencers : [],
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
    const { id, title, description, brandName, status, totalBudget, targetPlatforms, deliverables, campaignInfluencers } = data;

    const campaignIndex = campaigns.findIndex((c) => c.id === id);
    if (campaignIndex === -1) {
      return NextResponse.json({ message: 'Campaign not found' }, { status: 404, headers: CORS_HEADERS });
    }

    campaigns[campaignIndex] = {
      ...campaigns[campaignIndex],
      title: title ?? campaigns[campaignIndex].title,
      description: description ?? campaigns[campaignIndex].description,
      brandName: brandName ?? campaigns[campaignIndex].brandName,
      status: status ?? campaigns[campaignIndex].status,
      totalBudget: totalBudget !== undefined ? Number(totalBudget) : campaigns[campaignIndex].totalBudget,
      targetPlatforms: targetPlatforms ?? campaigns[campaignIndex].targetPlatforms,
      deliverables: Array.isArray(deliverables) ? deliverables : campaigns[campaignIndex].deliverables,
      campaignInfluencers: Array.isArray(campaignInfluencers) ? campaignInfluencers : campaigns[campaignIndex].campaignInfluencers,
    };

    return NextResponse.json(campaigns[campaignIndex], { headers: CORS_HEADERS });
  } catch (error) {
    return NextResponse.json({ message: 'Invalid request' }, { status: 400, headers: CORS_HEADERS });
  }
}
