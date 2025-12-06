const createNextIntlPlugin = require('next-intl/plugin');

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@ascisindan/ui', '@ascisindan/utils', '@ascisindan/types'],
  images: {
    domains: ['localhost', 'res.cloudinary.com', 'images.unsplash.com'],
  },
};

module.exports = withNextIntl(nextConfig);
