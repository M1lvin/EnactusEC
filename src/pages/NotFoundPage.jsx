import PageHero from '../components/PageHero.jsx'
import ActionLink from '../components/ActionLink.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function NotFoundPage() {
  const { t } = useLanguage()
  return (
    <main>
      <PageHero title="Страница не найдена" intro="Ошибка 404" />
      <div className="ec-page ec-page-content">
        <p>{t('Проверьте адрес или вернитесь на главную страницу Enactus EC.')}</p>
        <div className="ec-actions"><ActionLink to="/">{t('На главную')}</ActionLink></div>
      </div>
    </main>
  )
}
