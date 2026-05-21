import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Simple middleware — no auth gate for MVP (demo-friendly)
export function middleware(request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api).*)'],
};
