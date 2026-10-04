/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  images: { qualities: [100] },
  headers: async () => [
    {
      source: "/alain-arlettaz.vcf",
      headers: [{ key: "Content-Type", value: "text/vcard; charset=utf-8" }],
    },
  ],
};

export default nextConfig;
