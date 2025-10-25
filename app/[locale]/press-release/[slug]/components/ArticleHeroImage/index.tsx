import Image from 'next/image';
import styles from './ArticleHeroImage.module.css';

interface ArticleHeroImageProps {
  imageUrl: string;
  imageAlt: string;
}

export function ArticleHeroImage({ imageUrl, imageAlt }: ArticleHeroImageProps) {
  return (
    <div className={styles.heroImage}>
      <Image
        src={imageUrl}
        alt={imageAlt}
        width={1600}
        height={900}
        className={styles.heroImage__img}
        priority
      />
    </div>
  );
}
