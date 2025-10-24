'use client';

import { SocialSectionProps } from '@/app/lib/types';
import styles from './SocialSection.module.css';

const INSTAGRAM_URL = 'https://www.instagram.com/hotelindigobali/';
const LIGHTWIDGET_EMBED_URL =
  'https://cdn.lightwidget.com/widgets/1d28e1aebc5c5c53945abe4385a9e4a2.html';

export function SocialSection({ locale }: SocialSectionProps) {
  return (
    <section className="sm:pt-[100px] pb-0 sm:pb-5">
      <div className="container flex flex-col items-center">
        <h2 className={styles.heading}>Hit us up on the gram</h2>

        <div className={styles.buttonWrapper}>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.button}
          >
            Go Social
          </a>
        </div>

        <div className={styles.iframeWrapper}>
          <iframe
            title="Instagram feed from our official account"
            src={LIGHTWIDGET_EMBED_URL}
            scrolling="no"
            allowTransparency={true}
            className={styles.iframe}
            aria-label="Hotel Indigo Bali Instagram feed"
          />
        </div>
      </div>
    </section>
  );
}
