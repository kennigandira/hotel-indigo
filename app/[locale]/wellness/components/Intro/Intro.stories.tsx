import type { Meta, StoryObj } from '@storybook/react';
import { Intro } from '.';

const DESCRIPTION_SAVA_SPA = `
<p>Crowned as the Best Spa in a 5-star Resort in Indonesia, Sava Spa offers the uncomplicated indulgence of a head-to-toe experience. We provide a complete menu of pampering treatments designed for deep relaxation, combining modern holistic natural healing with traditional local wisdom. Our exquisite body care collection, local herbs, Balinese rice, and fresh sea salt offer therapeutic benefits that make a trip to Sava Spa a transformational experience.</p>

<p>Situated under a Zen pool inspired by Balinese age-old subak irrigation systems, Sava Spa features six couples' massage rooms—each with a shower facility and one with a bath—along with four treatment rooms for singles and a dedicated reflexology room. Our manicure and pedicure parlor has four pedicure stations, two manicure tables, and features designs resembling a vintage apothecary. We only use natural nail treatment products with top-of-the-line O.P.I nail lacquers. Sava Spa also includes two lounge areas, one for pre-treatment and one for post-treatment.</p>

<p>Well-trained in various methods, from traditional Balinese massage to Thai massage, acupressure, and more, our spa team's holistic approach includes meditation and chakra application in their treatments, along with developing their own massage oils and scrubs incorporating all-natural and locally-sourced ingredients. All our spa services are performed by our magnificent award-winning spa team, which has been recognized as the Best Junior Spa Therapist and Best Spa Receptionist in Indonesia, undoubtedly making it the best spa in Seminyak.</p>
`;

const meta = {
  title: 'Wellness/Intro',
  component: Intro,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Intro>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SavaSpa: Story = {
  args: {
    title: 'Sava Spa',
    description: DESCRIPTION_SAVA_SPA,
    imageUrl: 'https://seminyak.hotelindigo.com/images/facilities/spa.png',
    imageAlt: '',
    appointmentLink: 'https://ap.spatime.com/hibsb361/34467369/home',
    menuLink:
      'https://seminyak.hotelindigo.com/cms/storage/app/media/Sava Menu_New 2025_11JUNE_lowres.pdf',
    appointmentButtonText: 'Spa Appointment',
    menuButtonText: 'Sava Spa Menu',
  },
};

export const Gym: Story = {
  args: {
    title: '24/7 Gym',
    description: `
      <p>Our workout space features TRX suspension training equipment, free weights, spacious personal workout space, state-of-the-art cardio equipment, and a martial arts bag and floor zone. It’s always a good time to work out as our gym is open daily 24/7 to ensure you can meet your fitness goals.</p>
      <p>We also provide dedicated space for yoga or balance activities, feel free to consult with our fitness attendants &nbsp;for space availability.</p>
      <p>Check out daily resort activities and mind &amp; body private session for guided wellness activities.</p>
    `,
    imageUrl: 'https://seminyak.hotelindigo.com/images/facilities/health.png',
    imageAlt: 'Wellness Center',
  },
};

export const MinimalContent: Story = {
  args: {
    title: 'Pool & Recreation',
    description: `<p>Enjoy our infinity pool overlooking the ocean.</p>`,
    imageUrl: '/images/facilities/pool.png',
    imageAlt: 'Pool',
    appointmentLink: '#',
    menuLink: '#',
  },
};
