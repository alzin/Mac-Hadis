import { MetadataRoute } from 'next';

import { baseUrl } from '@/utils/baseUrl';

export default function robots(): MetadataRoute.Robots {
    // Staging: let crawlers reach the 401 + noindex responses instead of
    // blocking them, so staging URLs can't be listed from outside links.
    if (process.env.SITE_ENV === 'staging') {
        return { rules: [{ userAgent: '*', allow: '/' }] };
    }

    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
            },
        ],
        sitemap: `${baseUrl}/sitemap.xml`,
        host: baseUrl,
    };
}
