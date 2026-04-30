import { NextRequest, NextResponse } from 'next/server';

const USERS = [
  {
    id: '1',
    email: 'admin@agency.com',
    password: 'Admin@1234',
    role: 'ADMIN',
    firstName: 'Admin',
    lastName: 'User',
  },
  {
    id: '2',
    email: 'jane@example.com',
    password: 'Influencer@1234',
    role: 'INFLUENCER',
    firstName: 'Jane',
    lastName: 'Doe',
  },
];

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': 'https://influencer-connect-nine.vercel.app',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

  const user = USERS.find((u) => u.email === email && u.password === password);

  if (!user) {
    return NextResponse.json(
      { message: 'Invalid email or password' }, 
      { 
        status: 401,
        headers: { 'Access-Control-Allow-Origin': 'https://influencer-connect-nine.vercel.app' }
      }
    );
  }

  const { password: _pw, ...safeUser } = user;

  return NextResponse.json({
    accessToken: `mock-access-token-${user.id}-${Date.now()}`,
    refreshToken: `mock-refresh-token-${user.id}-${Date.now()}`,
    user: safeUser,
  }, {
    headers: { 'Access-Control-Allow-Origin': 'https://influencer-connect-nine.vercel.app' }
  });
}
