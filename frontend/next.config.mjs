/** @type {import('next').NextConfig} */
const nextConfig = {
  // no modo dev o React rodava o useEffect 2 vezes (2 GET), por isso desliguei
  reactStrictMode: false,
};

export default nextConfig;
