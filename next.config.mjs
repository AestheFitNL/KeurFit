/** @type {import('next').NextConfig} */

const nextConfig = {
  serverExternalPackages: ["pdfkit"],

  outputFileTracingIncludes: {
    "/api/beheer/facturen": [
      "./node_modules/pdfkit/js/data/**/*",
      "./public/keurfit-logo.png",
    ],
    "/api/mollie/webhook": [
      "./node_modules/pdfkit/js/data/**/*",
      "./public/keurfit-logo.png",
    ],
  },
};

export default nextConfig;
