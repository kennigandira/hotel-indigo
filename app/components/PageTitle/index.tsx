import styles from './PageTitle.module.css';

type PageTitleVariant = 'default' | 'dark';
type PageTitleSize = 'compact' | 'default' | 'large';

export default function PageTitle({
  title,
  subtitle,
  variant = 'default',
  size = 'default',
}: {
  title?: string;
  subtitle?: string;
  variant?: PageTitleVariant;
  size?: PageTitleSize;
}) {
  return (
    <div className="py-20 bg-grey">
      <div className="container mx-auto text-center font-primary font-light">
        {title && <h1 className="uppercase text-[2.8rem] text-primary">{title}</h1>}
        {subtitle && <h2 className="text-body text-[.9rem] mt-5">{subtitle}</h2>}
      </div>
    </div>
  );
}
