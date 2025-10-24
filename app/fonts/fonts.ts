import localFont from 'next/font/local'

export const beausite = localFont({
  src: [
    {
      path: './Beausite Fit Light.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: './Beausite Fit Regular.woff2',
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--font-beausite',
})
