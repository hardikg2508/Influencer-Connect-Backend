import { NextRequest, NextResponse } from 'next/server';

let influencers: any[] = [
  {
    id: 'inf-1',
    firstName: 'Jane',
    lastName: 'Doe',
    displayName: 'Jane Doe',
    niche: 'Lifestyle & Fashion',
    location: 'Mumbai, India',
    isOnboarded: true,
    socialAccounts: [
      { id: 'sa-1', platform: 'INSTAGRAM', handle: '@janedoe_style', followersCount: 184000 },
      { id: 'sa-2', platform: 'YOUTUBE', handle: 'JaneDoeVlogs', followersCount: 72000 },
    ],
    rateCard: [
      { id: 'rc-1', type: 'Instagram Story', price: 5000 },
      { id: 'rc-2', type: 'Instagram Reel', price: 15000 },
      { id: 'rc-3', type: 'YouTube Short', price: 10000 },
    ]
  },
  {
    id: 'inf-2',
    firstName: 'Riya',
    lastName: 'Sharma',
    displayName: 'Riya Sharma',
    niche: 'Beauty & Skincare',
    location: 'Delhi, India',
    isOnboarded: true,
    socialAccounts: [
      { id: 'sa-3', platform: 'INSTAGRAM', handle: '@riya_beauty', followersCount: 312000 },
      { id: 'sa-4', platform: 'TIKTOK', handle: '@riyaskincare', followersCount: 145000 },
    ],
    rateCard: [
      { id: 'rc-4', type: 'Instagram Reel', price: 25000 },
      { id: 'rc-5', type: 'Collab Reel', price: 35000 },
    ]
  },
  {
    id: 'inf-3',
    firstName: 'Arjun',
    lastName: 'Mehta',
    displayName: 'Arjun Mehta',
    niche: 'Fitness & Health',
    location: 'Bangalore, India',
    isOnboarded: true,
    socialAccounts: [
      { id: 'sa-5', platform: 'INSTAGRAM', handle: '@arjunfits', followersCount: 98000 },
      { id: 'sa-6', platform: 'YOUTUBE', handle: 'ArjunFitness', followersCount: 54000 },
    ],
    rateCard: [
      { id: 'rc-6', type: 'Instagram Post', price: 8000 },
      { id: 'rc-7', type: 'YouTube Long Form', price: 40000 },
    ]
  },
  {
    id: 'inf-4',
    firstName: 'Priya',
    lastName: 'Nair',
    displayName: 'Priya Nair',
    niche: 'Travel & Lifestyle',
    location: 'Goa, India',
    isOnboarded: true,
    socialAccounts: [
      { id: 'sa-7', platform: 'INSTAGRAM', handle: '@priya_travels', followersCount: 218000 },
      { id: 'sa-8', platform: 'TWITTER_X', handle: '@priyanair', followersCount: 42000 },
    ],
    rateCard: [
      { id: 'rc-8', type: 'Instagram Story', price: 7000 },
      { id: 'rc-9', type: 'Instagram Post', price: 12000 },
    ]
  },
  {
    id: 'inf-5',
    firstName: 'Kabir',
    lastName: 'Singh',
    displayName: 'Kabir Singh',
    niche: 'Tech & Gaming',
    location: 'Hyderabad, India',
    isOnboarded: false,
    socialAccounts: [
      { id: 'sa-9', platform: 'YOUTUBE', handle: 'KabirTechZone', followersCount: 389000 },
      { id: 'sa-10', platform: 'TWITTER_X', handle: '@kabirtech', followersCount: 67000 },
    ],
    rateCard: [
      { id: 'rc-10', type: 'YouTube Long Form', price: 50000 },
      { id: 'rc-11', type: 'YouTube Short', price: 15000 },
    ]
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
  return NextResponse.json(influencers, { headers: CORS_HEADERS });
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const { firstName, lastName, niche, location, socialAccounts, rateCard } = data;

    const newInfluencer = {
      id: `inf-${Date.now()}`,
      firstName: firstName || 'Unknown',
      lastName: lastName || '',
      displayName: `${firstName || ''} ${lastName || ''}`.trim() || 'Unknown',
      niche: niche || 'General',
      location: location || '',
      isOnboarded: false,
      socialAccounts: Array.isArray(socialAccounts) 
        ? socialAccounts.map((acc: any, index: number) => ({
            id: `sa-${Date.now()}-${index}`,
            platform: acc.platform,
            handle: acc.handle,
            followersCount: Number(acc.followersCount) || 0
          }))
        : [],
      rateCard: Array.isArray(rateCard)
        ? rateCard.map((rate: any, index: number) => ({
            id: `rc-${Date.now()}-${index}`,
            type: rate.type,
            price: Number(rate.price) || 0
          }))
        : [],
    };

    influencers.unshift(newInfluencer);

    return NextResponse.json(newInfluencer, { status: 201, headers: CORS_HEADERS });
  } catch (error) {
    return NextResponse.json({ message: 'Invalid request' }, { status: 400, headers: CORS_HEADERS });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const data = await req.json();
    const { id, firstName, lastName, niche, location, socialAccounts, isOnboarded, rateCard } = data;

    const index = influencers.findIndex(inf => inf.id === id);
    if (index === -1) {
      return NextResponse.json({ message: 'Influencer not found' }, { status: 404, headers: CORS_HEADERS });
    }

    influencers[index] = {
      ...influencers[index],
      firstName: firstName !== undefined ? firstName : influencers[index].firstName,
      lastName: lastName !== undefined ? lastName : influencers[index].lastName,
      displayName: `${firstName !== undefined ? firstName : influencers[index].firstName} ${lastName !== undefined ? lastName : influencers[index].lastName}`.trim(),
      niche: niche !== undefined ? niche : influencers[index].niche,
      location: location !== undefined ? location : influencers[index].location,
      isOnboarded: isOnboarded !== undefined ? isOnboarded : influencers[index].isOnboarded,
      socialAccounts: Array.isArray(socialAccounts) 
        ? socialAccounts.map((acc: any, idx: number) => ({
            id: acc.id || `sa-${Date.now()}-${idx}`,
            platform: acc.platform,
            handle: acc.handle,
            followersCount: Number(acc.followersCount) || 0
          }))
        : influencers[index].socialAccounts,
      rateCard: Array.isArray(rateCard)
        ? rateCard.map((rate: any, idx: number) => ({
            id: rate.id || `rc-${Date.now()}-${idx}`,
            type: rate.type,
            price: Number(rate.price) || 0
          }))
        : influencers[index].rateCard,
    };

    return NextResponse.json(influencers[index], { headers: CORS_HEADERS });
  } catch (error) {
    return NextResponse.json({ message: 'Invalid request' }, { status: 400, headers: CORS_HEADERS });
  }
}
