import { useEffect, useId, useRef, useState } from 'react'
import TodoNotice from './TodoNotice.jsx'
import './JoinForm.css'
import { useLanguage } from '../context/LanguageContext.jsx'

const initialValues = { name: '', group: '', phone: '', motivation: '' }

function validateField(name, value) {
  const text = value.trim()
  if (!text) return { name: 'Введите имя.', group: 'Укажите группу.', phone: 'Введите телефон.', motivation: 'Расскажите, почему хотите вступить.' }[name]
  if (name === 'phone') {
    const normalized = text.replace(/[\s()-]/g, '')
    if (!/^(?:\+996\d{9}|\d{9,12})$/.test(normalized)) return 'Введите телефон в формате +996 и 9 цифр или от 9 до 12 цифр без знака +.'
  }
  if (name === 'motivation' && Array.from(text).length < 20) return 'Напишите не менее 20 символов.'
  return ''
}

export default function JoinForm() {
  const { t } = useLanguage()
  const id = useId()
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const formRef = useRef(null)
  const successRef = useRef(null)

  useEffect(() => {
    if (submitted) successRef.current?.focus()
  }, [submitted])

  function onChange(event) {
    const { name, value } = event.target
    setValues(current => ({ ...current, [name]: value }))
  }

  function onBlur(event) {
    const { name, value } = event.target
    setErrors(current => ({ ...current, [name]: validateField(name, value) }))
  }

  function onSubmit(event) {
    event.preventDefault()
    const nextErrors = Object.fromEntries(Object.entries(values).map(([name, value]) => [name, validateField(name, value)]))
    setErrors(nextErrors)
    const invalid = Object.keys(values).find(name => nextErrors[name])
    if (invalid) {
      formRef.current.elements.namedItem(invalid)?.focus()
      return
    }
    // TODO: выбрать Formspree или EmailJS и подключить отправку на сервер.
    // Демонстрация успешной проверки: данные не отправляются и нигде не сохраняются.
    setValues(initialValues)
    setErrors({})
    setSubmitted(true)
  }

  const fieldProps = name => ({
    id: `${id}-${name}`, name, value: values[name], required: true,
    onChange, onBlur, 'aria-invalid': Boolean(errors[name]),
    'aria-describedby': `${id}-${name}-hint${errors[name] ? ` ${id}-${name}-error` : ''}`,
  })

  if (submitted) return (
    <div className="ec-join-success">
      <h3 ref={successRef} tabIndex={-1}>{t('Поля успешно проверены')}</h3>
      <TodoNotice>{t('Заявка не отправлена в клуб. Это демонстрация проверки полей; личные данные не сохранены. TODO: согласовать способ передачи заявки.')}</TodoNotice>
    </div>
  )

  return (
    <>
      <TodoNotice>{t('TODO: условия вступления уточняются у клуба. Сейчас работает только проверка полей: заявка не отправляется, личные данные не сохраняются.')}</TodoNotice>
      <form ref={formRef} className="ec-join-form" noValidate onSubmit={onSubmit} autoComplete="off">
        <div className="ec-join-field">
          <label htmlFor={`${id}-name`}>{t('Имя')}</label><input {...fieldProps('name')} type="text" />
          <span className="ec-join-hint" id={`${id}-name-hint`}>{t('Обязательное поле.')}</span>
          {errors.name && <span className="ec-join-error" id={`${id}-name-error`}>{t(errors.name)}</span>}
        </div>
        <div className="ec-join-field">
          <label htmlFor={`${id}-group`}>{t('Группа')}</label><input {...fieldProps('group')} type="text" />
          <span className="ec-join-hint" id={`${id}-group-hint`}>{t('Обязательное поле.')}</span>
          {errors.group && <span className="ec-join-error" id={`${id}-group-error`}>{t(errors.group)}</span>}
        </div>
        <div className="ec-join-field">
          <label htmlFor={`${id}-phone`}>{t('Телефон')}</label><input {...fieldProps('phone')} type="tel" inputMode="tel" />
          <span className="ec-join-hint" id={`${id}-phone-hint`}>{t('Формат: +996 и 9 цифр или 9–12 цифр. Обязательное поле.')}</span>
          {errors.phone && <span className="ec-join-error" id={`${id}-phone-error`}>{t(errors.phone)}</span>}
        </div>
        <div className="ec-join-field">
          <label htmlFor={`${id}-motivation`}>{t('Почему хочу вступить')}</label><textarea {...fieldProps('motivation')} minLength={20} />
          <span className="ec-join-hint" id={`${id}-motivation-hint`}>{t('Не менее 20 символов. Обязательное поле.')}</span>
          {errors.motivation && <span className="ec-join-error" id={`${id}-motivation-error`}>{t(errors.motivation)}</span>}
        </div>
        <button className="ec-action ec-join-submit" type="submit">{t('Проверить заявку')}</button>
      </form>
    </>
  )
}
