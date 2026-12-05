import { useLanguage } from '../../i18n/LanguageContext.jsx';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a className="footer__brand" href="#home" aria-label={t('backTop')}>
          <img src="img/brand/ma-logo-256.png" width="56" height="56" alt="" loading="lazy" />
        </a>
        <p className="footer__copy">
          <span dir="ltr">
            © {new Date().getFullYear()} · {t('footerMade')}
          </span>
        </p>
        <a className="footer__top mono" href="#home">
          <span>{t('backTop')}</span> <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
