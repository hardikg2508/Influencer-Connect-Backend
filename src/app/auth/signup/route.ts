import { NextRequest, NextResponse } from 'next/server';

// Simple in-memory user store (resets on server restart — fine for a mock)
const users: Array<{
  id: string;
  email: string;
  password: string;
  role: string;
  firstName: string;
  lastName: string;
}> = [
  { id: '1', email: 'admin@agency.com', password: 'Admin@1234', role: 'ADMIN', firstName: 'Admin', lastName: 'User' },
  { id: '2', email: 'jane@example.com', password: 'Influencer@1234', role: 'INFLUENCER', firstName: 'Jane', lastName: 'Doe' },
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

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': 'https://influencer-connect-nine.vercel.app',
};

export async function POST(req: NextRequest) {
  try {
    const { firstName, lastName, email, password, role } = await req.json();

    // Basic validation
    if (!firstName || !lastName || !email || !password || !role) {
      return NextResponse.json({ message: 'All fields are required.' }, { status: 400, headers: CORS_HEADERS });
    }
    if (!['ADMIN', 'INFLUENCER'].includes(role)) {
      return NextResponse.json({ message: 'Invalid role.' }, { status: 400, headers: CORS_HEADERS });
    }
    if (password.length < 8) {
      return NextResponse.json({ message: 'Password must be at least 8 characters.' }, { status: 400, headers: CORS_HEADERS });
    }

    // Check for duplicate email
    if (users.find((u) => u.email === email)) {
      return NextResponse.json({ message: 'An account with this email already exists.' }, { status: 409, headers: CORS_HEADERS });
    }

    // Create user
    const newUser = {
      id: String(users.length + 1),
      email,
      password,
      role,
      firstName,
      lastName,
    };
    users.push(newUser);

    const { password: _pw, ...safeUser } = newUser;

    return NextResponse.json(
      {
        accessToken: `mock-access-token-${newUser.id}-${Date.now()}`,
        refreshToken: `mock-refresh-token-${newUser.id}-${Date.now()}`,
        user: safeUser,
      },
      { status: 201, headers: CORS_HEADERS }
    );
  } catch (err) {
    return NextResponse.json({ message: 'Invalid request' }, { status: 400, headers: CORS_HEADERS });
  }
}
