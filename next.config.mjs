/** @type {import('next').NextConfig} */

const nextConfig = {
  serverExternalPackages: ["pdfkit"],

  outputFileTracingIncludes: {
    "/api/beheer/facturen": [
      "./node_modules/pdfkit/js/data/**/*",
    ],
    "/api/mollie/webhook": [
      "./node_modules/pdfkit/js/data/**/*",
    ],
  },
};

export default nextConfig;
