import type { NextConfig } from "next";

const LEGACY_EVENT_ROUTES: Array<[string, string]> = [
  // [old path prefix, event slug] — old URLs keep working after moving to /events/[slug]
  ["/mrc", "my-relationship-conference"],
  ["/recalibrate-leadership-summit", "recalibrate-leadership-summit-2027"],
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...LEGACY_EVENT_ROUTES.flatMap(([from, slug]) => [
        { source: from, destination: `/events/${slug}`, permanent: false },
        { source: `${from}/checkin`, destination: `/events/${slug}`, permanent: false },
        { source: `${from}/register`, destination: `/events/${slug}/register`, permanent: false },
      ]),
      { source: "/apostolic-shift/checkin", destination: "/events/apostolic-shift-2026", permanent: false },
      { source: "/apostolic-shift/register", destination: "/events/apostolic-shift-2026/register", permanent: false },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
        pathname: '/vi/**',
      },
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
        pathname: '/vi/**',
      },
      {
        // Spotify episode/show artwork
        protocol: 'https',
        hostname: 'i.scdn.co',
        pathname: '/image/**',
      },
      {
        // Contentful asset images (hero background, event images)
        protocol: 'https',
        hostname: 'images.ctfassets.net',
        pathname: '/**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
