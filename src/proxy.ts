import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getBlogByOldTitle, getBlogByTitle } from '@/services/blogs';

// Blog posts render on demand inside the root loading.tsx Suspense boundary, so
// notFound() / permanentRedirect() in the page arrive after a 200 status has
// been sent (a soft 404, or a meta refresh instead of a 308). Resolve the slug
// here, before rendering, so crawlers get a real status code.
async function resolveBlogPath(request: NextRequest) {
    const match = request.nextUrl.pathname.match(/^\/blogs\/([^/]+)$/);
    if (!match) return undefined;

    let title: string;
    try {
        title = decodeURIComponent(match[1]);
    } catch {
        return undefined; // Malformed encoding: leave it to the page.
    }

    if (await getBlogByTitle(title)) return undefined;

    const url = request.nextUrl.clone();
    const renamed = await getBlogByOldTitle(title);
    if (renamed) {
        url.pathname = `/blogs/${encodeURIComponent(renamed.title)}`;
        return NextResponse.redirect(url, 308);
    }

    // No route matches this path, so the not-found page renders with a 404.
    url.pathname = '/_not-found';
    return NextResponse.rewrite(url);
}

// Staging (the password-protected test site on Vercel) sets SITE_ENV=staging.
// Production never sets it, so none of this runs there.
const isStaging = process.env.SITE_ENV === 'staging';

function stagingAuth(request: NextRequest) {
    const user = process.env.STAGING_BASIC_AUTH_USER;
    const password = process.env.STAGING_BASIC_AUTH_PASSWORD;

    const header = request.headers.get('authorization') || '';
    if (user && password && header.startsWith('Basic ')) {
        try {
            const bytes = Uint8Array.from(atob(header.slice(6)), (c) => c.charCodeAt(0));
            const decoded = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
            const separator = decoded.indexOf(':');
            if (
                separator !== -1 &&
                decoded.slice(0, separator) === user &&
                decoded.slice(separator + 1) === password
            ) {
                return undefined; // Signed in.
            }
        } catch {
            // Malformed header: fall through to the login prompt.
        }
    }

    // Fails closed: if the credentials are not configured, nobody gets in.
    return new NextResponse('Authentication required', {
        status: 401,
        headers: {
            'WWW-Authenticate': 'Basic realm="Staging", charset="UTF-8"',
            'X-Robots-Tag': 'noindex, nofollow',
        },
    });
}

export async function proxy(request: NextRequest) {
    if (isStaging) {
        const denied = stagingAuth(request);
        if (denied) return denied;

        const response = await stagingProxy(request);
        response.headers.set('X-Robots-Tag', 'noindex, nofollow');
        return response;
    }

    // API routes are only matched so staging can protect them.
    if (request.nextUrl.pathname.startsWith('/api/')) {
        return NextResponse.next();
    }

    return productionProxy(request);
}

// Staging runs on Vercel, which handles HTTPS and hosts itself, so only the
// blog status handling applies.
async function stagingProxy(request: NextRequest) {
    if (request.nextUrl.pathname.startsWith('/api/')) {
        return NextResponse.next();
    }
    return (await resolveBlogPath(request)) ?? NextResponse.next();
}

async function productionProxy(request: NextRequest) {
    // Use the raw Host header (Reliable on Cloud Run)
    // This handles cases where internal container hostname is "localhost"
    const hostHeader = request.headers.get('host') || '';
    const [hostname] = hostHeader.split(':');

    const url = request.nextUrl.clone();

    // FALSE = Redirect "www" -> "mac-hadis.com" (Your Goal)
    const forceWWW = false;

    if (!forceWWW && hostname.startsWith('www.')) {
        url.hostname = hostname.replace('www.', '');
        url.port = '';
        return NextResponse.redirect(url, 301);
    }

    if (forceWWW && !hostname.startsWith('www.')) {
        url.hostname = `www.${hostname}`;
        url.port = '';
        return NextResponse.redirect(url, 301);
    }

    // Cloud Run terminates SSL, so check x-forwarded-proto to force HTTPS
    // Files under /images are left out: next/image reads them through an internal
    // plain-HTTP request, and redirecting that request breaks every local image.
    if (process.env.NODE_ENV === 'production' && !request.nextUrl.pathname.startsWith('/images/')) {
        const proto = request.headers.get('x-forwarded-proto');
        if (proto === 'http') {
            url.protocol = 'https:';
            return NextResponse.redirect(url, 301);
        }
    }

    const blogResponse = await resolveBlogPath(request);
    if (blogResponse) return blogResponse;

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)',
        // Only acted on in staging, see proxy() above.
        '/api/:path*',
    ],
};