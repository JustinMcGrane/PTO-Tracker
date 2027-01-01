/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Guides that were combined into a stronger page. Keep these so old links and
  // search results still work.
  async redirects() {
    return [
      { source: "/how-does-pto-accrual-work", destination: "/pto-accrual", permanent: true },
      { source: "/pto-payout", destination: "/pto-payout-calculator", permanent: true },
    ];
  },
};

module.exports = nextConfig;
