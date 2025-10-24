import type { Meta, StoryObj } from '@storybook/react'
import NavBar from './index'
import HeroImage from '../HeroImage'
import { HERO_SLIDES_SEMINYAK } from '@/app/lib/data/heroImages'

const NavBarWithHeroImage = ({locale}: {locale: string}) => {
    return (
        <>
        <NavBar locale={locale} />
        <HeroImage images={HERO_SLIDES_SEMINYAK} isAnimated />
        </>
    )
}

const meta = {
  title: 'Components/NavBar',
  component: NavBarWithHeroImage,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    backgrounds: {
      default: 'light',
    },
},
} satisfies Meta<typeof NavBar>

export default meta
type Story = StoryObj<typeof meta>

export const English: Story = {
  args: {
    locale: 'en',
  },
}

export const Indonesian: Story = {
  args: {
    locale: 'id',
  },
}

export const Russian: Story = {
  args: {
    locale: 'ru',
  },
}

export const Korean: Story = {
  args: {
    locale: 'ko',
  },
}

export const Chinese: Story = {
  args: {
    locale: 'zh',
  },
}

export const Arabic: Story = {
  args: {
    locale: 'ar',
  },
}

/**
 * Desktop layout (lg breakpoint and above)
 */
export const DesktopView: Story = {
  args: {
    locale: 'en',
  },
  parameters: {
    viewport: {
      defaultViewport: 'desktop',
    },
  },
}

/**
 * Tablet layout (md breakpoint)
 */
export const TabletView: Story = {
  args: {
    locale: 'en',
  },
  parameters: {
    viewport: {
      defaultViewport: 'tablet',
    },
  },
}

/**
 * Mobile layout (sm breakpoint)
 */
export const MobileView: Story = {
  args: {
    locale: 'en',
  },
  parameters: {
    viewport: {
      defaultViewport: 'iphone12',
    },
  },
}
