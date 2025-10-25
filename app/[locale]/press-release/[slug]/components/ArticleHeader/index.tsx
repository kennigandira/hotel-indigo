import styles from './ArticleHeader.module.css';

interface ArticleHeaderProps {
  title: string;
  publishedDate: string;
}

export function ArticleHeader({ title, publishedDate }: ArticleHeaderProps) {
  const formattedDate = new Date(publishedDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className={styles.articleHeader}>
      <h1 className={styles.articleHeader__title}>{title}</h1>
      <p className={styles.articleHeader__date}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="25"
          fill="#000000"
          viewBox="0 0 256 256"
          className={styles.articleHeader__icon}
        >
          <path d="M208,34H182V24a6,6,0,0,0-12,0V34H86V24a6,6,0,0,0-12,0V34H48A14,14,0,0,0,34,48V208a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V48A14,14,0,0,0,208,34ZM48,46H74V56a6,6,0,0,0,12,0V46h84V56a6,6,0,0,0,12,0V46h26a2,2,0,0,1,2,2V82H46V48A2,2,0,0,1,48,46ZM208,210H48a2,2,0,0,1-2-2V94H210V208A2,2,0,0,1,208,210Z"></path>
        </svg>
        {formattedDate}
      </p>
    </div>
  );
}
