import styles from './PageTitle.module.css';
import Image from 'next/image';

type PageTitleVariant = 'default' | 'dark';
type PageTitleSize = 'compact' | 'default' | 'large';
type PageTitleAlignment = 'center' | 'left';

const BACKGROUND_COLOR = '#f4f4f1';
const PADDING_MOBILE = '40px';
const PADDING_DESKTOP = '80px';

export default function PageTitle({
  title,
  subtitle,
  variant = 'default',
  size = 'default',
  alignment = 'center',
  image,
  imageAlt = '',
  imageWidth = 240,
  imageHeight = 240,
}: {
  title?: string;
  subtitle?: string;
  variant?: PageTitleVariant;
  size?: PageTitleSize;
  alignment?: PageTitleAlignment;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
}) {
  const hasImage = !!image;
  const isLeftAligned = alignment === 'left' || hasImage;

  return (
    <section
      className="py-[40px] sm:py-[80px] relative"
      style={{ backgroundColor: BACKGROUND_COLOR }}
    >
      <div className={`container mx-auto font-primary font-light flex flex-col sm:flex-row items-center ${hasImage ? 'justify-between' : 'justify-center'}`}>
        <div className={hasImage ? 'sm:w-[65%]' : 'text-center'}>
          {title && (
            <h1 className={`uppercase text-[1.8rem] sm:text-[2.8rem] text-primary ${isLeftAligned ? 'text-left' : 'text-center'}`}>
              {title}
            </h1>
          )}
          {subtitle && (
            <p className={`text-body text-[.9rem] mt-[15px] sm:mt-[20px] ${isLeftAligned ? 'text-left' : 'text-center'}`}>
              {subtitle}
            </p>
          )}
        </div>
        {hasImage && (
          <div>
            <Image
              src={image}
              alt={imageAlt}
              width={imageWidth}
              height={imageHeight}
            />
          </div>
        )}
      </div>
    </section>
  );
}
