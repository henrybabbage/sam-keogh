/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    allowedDevOrigins: ['127.0.0.1'],
    images: {
        remotePatterns: [
            { protocol: 'https', hostname: 'i.vimeocdn.com' },
            { protocol: 'https', hostname: 'player.vimeo.com' },
            { protocol: 'https', hostname: 'cdn.sanity.io' }
        ]
    },
    env: {
        NEXT_PUBLIC_SANITY_DATASET: process.env.NEXT_PUBLIC_SANITY_DATASET,
        NEXT_PUBLIC_SANITY_PROJECT_ID: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
        NEXT_PUBLIC_SANITY_API_VERSION: process.env.NEXT_PUBLIC_SANITY_API_VERSION
    }
}

export default nextConfig
