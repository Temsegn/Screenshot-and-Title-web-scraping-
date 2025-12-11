/** @type {import('next').NextConfig} */
const nextConfig = {
    // Disable server-side rendering for API routes that use puppeteer
    webpack: (config, { isServer }) => {
        // Only modify config for server-side
        if (isServer) {
            // Mark puppeteer as external
            config.externals.push({
                puppeteer: 'commonjs puppeteer',
            });

            // Exclude source map files
            config.module.rules.push({
                test: /\.map$/,
                loader: 'ignore-loader'
            });
        }

        return config;
    },

    // Disable ESLint during build
    eslint: {
        ignoreDuringBuilds: true,
    },

    // Disable type checking during build
    typescript: {
        ignoreBuildErrors: true,
    },
}

module.exports = nextConfig