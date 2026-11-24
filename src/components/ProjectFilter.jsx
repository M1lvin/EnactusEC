import { useLanguage } from '../context/LanguageContext.jsx'

export default function ProjectFilter({ options, value, onChange }) {
  const { t } = useLanguage()
  return (
    <div className="ec-filter">
      <label htmlFor="project-direction">{t('Направление проекта')}</label>
      <select id="project-direction" value={value} onChange={event => onChange(event.target.value)}>
        <option value="all">{t('Все направления')}</option>
        {options.map(option => <option key={option.id} value={option.id}>{t(option.label)}</option>)}
      </select>
      <small>{t('Направления уточняются у клуба.')}</small>
    </div>
  )
}
