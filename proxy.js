import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';


export function proxy(request) {
  const token = request.cookies.get('token')?.value;

  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  try {
    jwt.verify(token, process.env.JWT_SECRET);
    return NextResponse.next();
  } catch (err) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
}


export const config = {
   matcher: ['/home/:path*', ],
   };