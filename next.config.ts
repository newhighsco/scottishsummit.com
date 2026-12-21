import config from '@newhighsco/press-start/config'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      new URL('https://i.ytimg.com/vi/**'),
      new URL('https://sessionize.com/image/**'),
      new URL('https://cdn.sessionize.com/image/**')
    ]
  },
  rewrites: () => [
    {
      source: '/sponsor-pack',
      destination:
        'https://scottishsummitwebsite.blob.core.windows.net/resources/Scottish%20Summit%2026%20Sponsor%20Opportunities.pdf'
    },
    {
      source: '/access-pass',
      destination:
        'https://scottishsummitwebsite.blob.core.windows.net/resources/Scottish%20Summit%20-%20Access%20Pass%20-%20Saturday.pdf'
    }
  ],
  redirects: () => [
    {
      source: '/tickets',
      destination: 'https://fienta.com/scottish-summit-2026',
      permanent: false
    },
    { source: '/workshops', destination: '/', permanent: true }
  ]
}

export default config(nextConfig)
