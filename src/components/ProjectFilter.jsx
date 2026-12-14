import { useLanguage } from '../context/LanguageContext.jsx'

export default function ProjectFilter({ options, value, onChange }) {
  const { t } = useLanguage()
  return (
    <label className="catalogue-filter">
      <span className="ec-sr-only">{t('Направление проекта')}</span>
      <select id="project-direction" value={value} onChange={event => onChange(event.target.value)}>
        <option value="all">{t('Все направления')}</option>
        {options.map(option => <option key={option.id} value={option.id}>{t(option.label)}</option>)}
      </select>
    </label>
  )
}
