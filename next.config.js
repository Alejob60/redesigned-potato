/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configuración para resolver el problema de rutas en OneDrive
  experimental: {
    turbo: {
      rules: {
        '*.tsx': {
          loaders: ['builtin:tsx'],
          as: '*.tsx'
        },
        '*.ts': {
          loaders: ['builtin:ts'],
          as: '*.ts'
        }
      }
    }
  },
  // Deshabilitar Turbopack temporalmente para evitar problemas de resolución
  // webpack: (config) => {
  //   config.experiments = {
  //     ...config.experiments,
  //     topLevelAwait: true,
  //   }
  //   return config
  // },
  reactStrictMode: true,
  swcMinify: true,
  // Configuración para resolver módulos
  webpack: (config) => {
    config.resolve.modules = [
      ...config.resolve.modules,
      'node_modules',
      '.'
    ];
    return config;
  }
}

export default nextConfig