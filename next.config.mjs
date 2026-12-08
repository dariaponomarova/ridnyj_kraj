/** @type {import('next').NextConfig} */
const nextConfig = {
  // Сайт збирається у звичайні HTML-файли (папка out/), тож його можна розмістити на будь-якому безкоштовному хостингу.
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
