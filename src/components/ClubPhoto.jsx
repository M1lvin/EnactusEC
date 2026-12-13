import { useLanguage } from '../context/LanguageContext.jsx'

export default function ClubPhoto({
  photo,
  className = '',
  priority = false,
  sizes = '(max-width: 767px) 100vw, 1200px',
}) {
  const { t } = useLanguage()
  return (
    <img
      className={className}
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={photo.srcSet ? sizes : undefined}
      alt={t(photo.alt)}
      width={photo.width}
      height={photo.height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
    />
  )
}
