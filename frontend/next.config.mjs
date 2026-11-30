/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Em desenvolvimento o modo estrito executa o useEffect duas vezes (dois GET).
  // Desligado para o painel de requisicoes mostrar uma chamada por acao.
  reactStrictMode: false,
};

export default nextConfig;
