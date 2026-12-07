/** @type {import('next').NextConfig} */
const MAGENTO_URL = process.env.MAGENTO_URL || "http://localhost:8080";

const nextConfig = {
  reactStrictMode: true,
  // Browser -> Next.js -> Magento. Isse CORS ka masla nahi aata.
  async rewrites() {
    return [
      {
        source: "/magento-graphql",
        destination: `${MAGENTO_URL}/graphql`,
      },
    ];
  },
};

export default nextConfig;
