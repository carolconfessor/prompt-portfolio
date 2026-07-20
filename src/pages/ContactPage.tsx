import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import type { ContactFormValues } from '@/types'

export function ContactPage() {
  const { t } = useTranslation()

  const contactSchema = z.object({
    name: z.string().min(2, t('contact.form.validation.name')),
    email: z.string().email(t('contact.form.validation.email')),
    message: z.string().min(10, t('contact.form.validation.message')),
  })
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = (data: ContactFormValues) => {
    console.info('Form submitted:', data)
  }

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
      <h1 className="text-3xl font-semibold">{t('contact.title')}</h1>
      <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label className="mb-2 block text-sm text-slate-300">{t('contact.form.name')}</label>
          <input
            {...register('name')}
            className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100"
          />
          {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name.message}</p>}
        </div>
        <div>
          <label className="mb-2 block text-sm text-slate-300">{t('contact.form.email')}</label>
          <input
            {...register('email')}
            className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100"
          />
          {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>}
        </div>
        <div>
          <label className="mb-2 block text-sm text-slate-300">{t('contact.form.message')}</label>
          <textarea
            {...register('message')}
            rows={4}
            className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100"
          />
          {errors.message && <p className="mt-1 text-sm text-red-400">{errors.message.message}</p>}
        </div>
        <Button type="submit">{t('contact.form.submit')}</Button>
      </form>
    </section>
  )
}
