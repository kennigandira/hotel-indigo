import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import Modal from '.';
import Button from '../Button';

const meta = {
  title: 'components/Modal',
  component: Modal,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Modal>;

export default meta;

type Story = StoryObj<typeof meta>;

const VideoModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Video Modal</Button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} variant="video">
        <div className="aspect-[16/11] sm:aspect-[16/9] w-11/12 max-w-5xl">
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/ubKPbgy2ODE"
            title="A welcoming holiday cocoon ideal for relaxation | Standard Room Garden View"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>
      </Modal>
    </>
  );
};

export const Video: Story = {
  args: {
    isOpen: true,
    onClose: () => {},
    children: <></>,
  },
  render: () => <VideoModal />,
};

const AmenitiesModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Amenities Modal</Button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <div>
          <h3 className="text-lg text-primary uppercase">Room Amenities</h3>
          <p className="my-4 text-[.9rem] text-primary uppercase">Features</p>
          <ul className="list-disc text-[.9rem]">
            <li className="pb-2 flex items-start gap-[10px]">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#002d52" viewBox="0 0 256 256">
                <path d="M232,192H200V168h24a8,8,0,0,0,7.76-9.94l-32-128a8,8,0,0,0-15.52,0l-32,128A8,8,0,0,0,160,168h24v24H120V176h8a8,8,0,0,0,0-16h-8V144h8a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16h8v16H40a8,8,0,0,0,0,16h8v16H24a8,8,0,0,0,0,16H232a8,8,0,0,0,0-16ZM192,65l21.75,87h-43.5ZM64,144h40v16H64Zm0,32h40v16H64Zm52-80A28,28,0,1,0,88,68,28,28,0,0,0,116,96Zm0-40a12,12,0,1,1-12,12A12,12,0,0,1,116,56Z"></path>
              </svg>
              Private balcony with daybed
            </li>
            <li className="pb-2 flex items-start gap-[10px]">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#002d52" viewBox="0 0 256 256">
                <path d="M241.57,171.2,141.33,96l23.46-17.6A8,8,0,0,0,168,72a40,40,0,1,0-80,0,8,8,0,0,0,16,0,24,24,0,0,1,47.69-3.78L123.34,89.49l-.28.21L14.43,171.2A16,16,0,0,0,24,200H232a16,16,0,0,0,9.6-28.8ZM232,184H24l104-78,104,78Z"></path>
              </svg>
              Separate boudoir for makeup and walk-in closet
            </li>
          </ul>
        </div>
      </Modal>
    </>
  );
};

export const Amenities: Story = {
  args: {
    isOpen: true,
    onClose: () => {},
    children: <></>,
  },
  render: () => <AmenitiesModal />,
};