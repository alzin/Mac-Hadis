import { MetadataRoute } from 'next';

import { baseUrl } from '@/utils/baseUrl';

export default function robots(): MetadataRoute.Robots {
    // The staging site must never be indexed.
    if (process.env.SITE_ENV === 'staging') {
        return { rules: [{ userAgent: '*', disallow: '/' }] };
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
