import { useId, useRef, useState } from 'react'
import { site } from '../data/site.js'
import './JoinForm.css'
import { useLanguage } from '../context/LanguageContext.jsx'

const initialValues = { name: '', group: '', phone: '', motivation: '' }

function validateField(name, value) {
  const text = value.trim()
  if (!text) return { name: 'Введите фамилию и имя.', group: 'Укажите группу.', phone: 'Введите телефон.', motivation: 'Расскажите, почему хотите вступить.' }[name]
  if (name === 'name' && (!/^[\p{L}\p{M} ’'ʼ.-]+$/u.test(text) ||
    text.split(/\s+/).filter(part => /\p{L}/u.test(part)).length < 2)) {
    return 'Укажите фамилию и имя. Отчество можно добавить при наличии.'
  }
  if (name === 'group' && !/[\p{L}\p{N}]/u.test(text)) return 'Укажите группу.'
  if (name === 'phone') {
    // Only allow a parenthesised area code and single separators between groups.
    const formatted = /^(?:\+996[ -]?)?(?:\(\d{3}\)[ -]?)?\d+(?:[ -]\d+)*$/
    if (!formatted.test(text)) return 'Проверьте формат номера и расположение скобок.'
    const normalized = text.replace(/[ ()-]/g, '')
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

  function onChange(event) {
    setSubmitted(false)
    const { name, value } = event.target
    setValues(current => ({ ...current, [name]: value }))
    if (errors[name]) {
      setErrors(current => ({ ...current, [name]: validateField(name, value) }))
    }
  }

  function onBlur(event) {
    if (submitted) return
    const { relatedTarget, target: { name, value, form } } = event
    if (relatedTarget?.type === 'submit' && relatedTarget.form === form) return
    setErrors(current => ({ ...current, [name]: validateField(name, value) }))
  }

  function onSubmit(event) {
    event.preventDefault()
    if (submitted) return
    const nextErrors = Object.fromEntries(Object.entries(values).map(([name, value]) => [name, validateField(name, value)]))
    setErrors(nextErrors)
    const invalid = Object.keys(values).find(name => nextErrors[name])
    if (invalid) {
      formRef.current.elements.namedItem(invalid)?.focus()
      return
    }
    // TODO: согласовать с клубом способ передачи заявок.
    setValues(initialValues)
    setErrors({})
    setSubmitted(true)
  }

  const fieldProps = name => ({
    id: `${id}-${name}`, name, value: values[name], required: true,
    onChange, onBlur, 'aria-invalid': Boolean(errors[name]),
    'aria-describedby': `${id}-${name}-hint${errors[name] ? ` ${id}-${name}-error` : ''}`,
  })

  return (
    <>
      <p>{t('Это демонстрационная анкета. Поля проверяются в браузере, данные остаются у вас.')}</p>
      <form ref={formRef} className="ec-join-form" noValidate onSubmit={onSubmit} autoComplete="off">
        <div className="ec-join-field">
          <label htmlFor={`${id}-name`}>{t('ФИО')}</label><input {...fieldProps('name')} type="text" autoComplete="name" />
          <span className="ec-join-hint" id={`${id}-name-hint`}>{t('Фамилия и имя обязательны, отчество при наличии.')}</span>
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
        <button className="ec-action ec-join-submit" type="submit" disabled={submitted}>
          {t(submitted ? 'Поля успешно проверены' : 'Проверить заявку')}
        </button>
      </form>
      <div role="status">
        {submitted && (
          <div className="ec-join-success">
            <p>{t('Данные прошли проверку в браузере. Чтобы обсудить вступление, напишите команде в Instagram.')}</p>
            <a className="ec-action" href={site.contacts.instagram.href}>{t('Связаться в Instagram')}</a>
          </div>
        )}
      </div>
    </>
  )
}
