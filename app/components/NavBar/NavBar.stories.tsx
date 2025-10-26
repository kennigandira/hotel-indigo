import type { Meta, StoryObj } from '@storybook/react'
import NavBar from './index'
import HeroImage from '../HeroImage'
import { HERO_SLIDES_SEMINYAK } from '@/app/lib/data/heroImages'

const NavBarWithHeroImage = () => {
    return (
        <>
        <NavBar />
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

export const English: Story = {}

export const Indonesian: Story = {}

export const Russian: Story = {}

export const Korean: Story = {}

export const Chinese: Story = {}

export const Arabic: Story = {}

/**
 * Desktop layout (lg breakpoint and above)
 */
export const DesktopView: Story = {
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
  parameters: {
    viewport: {
      defaultViewport: 'iphone12',
    },
  },
}
