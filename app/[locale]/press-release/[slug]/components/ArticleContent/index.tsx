import styles from './ArticleContent.module.css';

interface ArticleContentProps {
  htmlContent: string;
}

export function ArticleContent({ htmlContent }: ArticleContentProps) {
  return (
    <div
      className={styles.articleContent}
      dangerouslySetInnerHTML={{ __html: htmlContent }}
    />
  );
}
