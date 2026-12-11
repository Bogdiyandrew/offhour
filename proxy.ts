import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Lasă roboții de indexare (Googlebot are IP din SUA) să acceseze ambele limbi fără redirect
  const userAgent = request.headers.get('user-agent') || '';
  const isBot = /bot|googlebot|crawler|spider|bingbot|yandex|duckduckbot/i.test(userAgent);
  if (isBot) {
    return intlMiddleware(request);
  }

  // 2. Respectă alegerea manuală dacă utilizatorul a apăsat deja pe RO / EN
  const savedLocale = request.cookies.get('NEXT_LOCALE')?.value;
  const isAlreadyEn = pathname === '/en' || pathname.startsWith('/en/');

  // 3. Citește țara reală injectată automat de Vercel (în localhost cade pe 'RO')
  const country = request.headers.get('x-vercel-ip-country') || 'RO';

  // Redirecționează pe /en la prima vizită dacă IP-ul nu e din România sau Moldova
  if (!savedLocale && !isAlreadyEn && country !== 'RO' && country !== 'MD') {
    const url = request.nextUrl.clone();
    url.pathname = `/en${pathname === '/' ? '' : pathname}`;

    const response = NextResponse.redirect(url);
    response.cookies.set('NEXT_LOCALE', 'en', {
      path: '/',
      maxAge: 60 * 60 * 24 * 30,
      sameSite: 'lax'
    });
    return response;
  }

  return intlMiddleware(request);
}

export const config = {
  // Ignoră rutele interne Next.js și fișierele statice din public/ (poze, video, favicon)
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};