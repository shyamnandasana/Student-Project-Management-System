import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST() {
    const cookieStore = await cookies();
    cookieStore.delete('token');

    const response = NextResponse.json({ success: true, message: 'Logged out successfully' });
    response.cookies.set('token', '', {
        httpOnly: true,
        expires: new Date(0),
        path: '/',
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
    });
    return response;
}

export async function GET(request: Request) {
    const cookieStore = await cookies();
    cookieStore.delete('token');

    const url = new URL('/login', request.url);
    const response = NextResponse.redirect(url);
    response.cookies.set('token', '', {
        httpOnly: true,
        expires: new Date(0),
        path: '/',
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
    });
    return response;
}
