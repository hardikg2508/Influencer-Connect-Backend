import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    profile: {
      firstName: 'Jane',
      displayName: 'Jane Doe',
      niche: 'Lifestyle & Fashion',
      city: 'Mumbai',
      country: 'India',
      isVerified: true,
    },
    stats: {
      activeCampaigns: 3,
      pendingActions: 2,
      totalEarned: 127500,
      totalFollowers: 284000,
    },
    socialAccounts: [
      { platform: 'INSTAGRAM', handle: '@janedoe_style', followersCount: 184000 },
      { platform: 'YOUTUBE', handle: 'JaneDoeVlogs', followersCount: 72000 },
      { platform: 'TWITTER_X', handle: '@janedoe', followersCount: 28000 },
    ],
    campaigns: [
      {
        id: 'ci-1',
        campaignTitle: 'Summer Glow Collection',
        brandName: 'Lakme India',
        stage: 'CONTENT_REVIEW',
        agreedRateINR: 35000,
        offeredAt: '2026-04-10T10:00:00Z',
      },
      {
        id: 'ci-2',
        campaignTitle: 'Fit & Fresh Campaign',
        brandName: 'Mamaearth',
        stage: 'CONTENT_CREATION',
        agreedRateINR: 28000,
        offeredAt: '2026-04-18T10:00:00Z',
      },
      {
        id: 'ci-3',
        campaignTitle: 'Festive Wardrobe Haul',
        brandName: 'Myntra',
        stage: 'OFFERED',
        agreedRateINR: 42000,
        offeredAt: '2026-04-27T10:00:00Z',
      },
    ],
  });
}
