import { useLanguage } from '../../i18n/LanguageContext.jsx';

export default function LanguageSwitch() {
  const { lang, toggle, t } = useLanguage();
  return (
    <button className="lang-switch" type="button" onClick={toggle} aria-label={t('langLabel')}>
      <span className={`lang-switch__opt${lang === 'en' ? ' is-active' : ''}`}>EN</span>
      <span className="lang-switch__sep" aria-hidden="true" />
      <span className={`lang-switch__opt lang-switch__opt--ar${lang === 'ar' ? ' is-active' : ''}`} lang="ar">
        ع
      </span>
    </button>
  );
}
