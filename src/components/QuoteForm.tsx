import { AlertCircle, ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { ErrorSummary, FieldError, FormStatusMessage, Honeypot } from '../core/forms/components'
import type { FormValues } from '../core/forms/types'
import { useForm, type FormController } from '../core/forms/useForm'
import { quoteForm } from '../forms'

/**
 * The quote request (tarjouspyyntö) – the site's main conversion. Built on the starter's headless
 * useForm: accessible errors, duplicate-submit guard, and in demo builds nothing is ever sent.
 * Order: what → which vehicle → details → contact, so the easy choices come first.
 */
const inputCls =
  'mt-2 block w-full rounded-[2px] border border-ink/25 bg-white px-4 py-3 text-base text-ink transition placeholder:text-muted/70 hover:border-ink/50 focus:border-ink aria-[invalid=true]:border-[#b3261e] aria-[invalid=true]:bg-[#fff6f5]'
const labelCls = 'block font-semibold text-ink'
const errorCls = 'mt-2 flex items-start gap-1.5 text-[0.95rem] font-medium text-[#b3261e]'
const radioCls =
  'peer size-5 flex-none appearance-none rounded-full border-2 border-ink/35 bg-white transition checked:border-[6px] checked:border-ink focus-visible:outline-offset-2'

function Req() {
  return (
    <span aria-hidden="true" className="text-orange-deep">
      {' '}
      *
    </span>
  )
}

function Optional() {
  return <span className="font-normal text-muted"> (vapaaehtoinen)</span>
}

function Choice({ form, name, columns }: { form: FormController; name: string; columns: string }) {
  const field = form.spec.fields.find((f) => f.name === name)!
  return (
    <fieldset>
      <legend className={`${labelCls} text-lg`}>
        {field.label}
        {field.required ? <Req /> : <Optional />}
      </legend>
      <div className={`mt-3 grid gap-2.5 ${columns}`}>
        {field.options?.map((o) => (
          <label
            key={o.value}
            className="flex min-h-13 items-center gap-3 rounded-[2px] border border-ink/15 bg-white px-4 py-3 text-[0.98rem] font-medium transition hover:border-ink/50 has-[:checked]:border-ink has-[:checked]:bg-fog has-[:checked]:shadow-[inset_4px_0_0_var(--color-orange)]"
          >
            <input {...form.option(name, o.value)} className={radioCls} />
            {o.label}
          </label>
        ))}
      </div>
      <FieldError form={form} name={name} className={errorCls} />
    </fieldset>
  )
}

function TextField({ form, name, hint, textarea, className = '' }: { form: FormController; name: string; hint?: ReactNode; textarea?: boolean; className?: string }) {
  const field = form.spec.fields.find((f) => f.name === name)!
  const hintId = hint ? `${form.ids[name]}-hint` : undefined
  const props = form.input(name)
  const describedBy = [props['aria-describedby'], hintId].filter(Boolean).join(' ') || undefined
  return (
    <div className={className}>
      <label htmlFor={form.ids[name]} className={labelCls}>
        {field.label}
        {field.required ? <Req /> : <Optional />}
      </label>
      {hint && (
        <p id={hintId} className="mt-1 text-sm text-muted">
          {hint}
        </p>
      )}
      {textarea ? (
        <textarea {...props} aria-describedby={describedBy} rows={5} className={`${inputCls} resize-y`} />
      ) : (
        <input {...props} aria-describedby={describedBy} className={inputCls} />
      )}
      <FieldError form={form} name={name} className={errorCls} />
    </div>
  )
}

export function QuoteForm({ initialValues }: { initialValues?: Partial<FormValues> }) {
  const form = useForm(quoteForm, { initialValues })
  const done = form.status.type === 'demo' || form.status.type === 'success'
  return (
    <form {...form.formProps} className="space-y-9">
      <ErrorSummary
        form={form}
        className="border-l-4 border-[#b3261e] bg-white p-5 text-ink focus:outline-none [&_a]:font-medium [&_a]:text-[#b3261e] [&_a]:underline [&_li]:mt-1.5 [&_p]:font-bold [&_ul]:mt-2"
      />
      <p className="text-sm text-muted">
        Tähdellä (<span aria-hidden="true">*</span>
        <span className="sr-only">tähti</span>) merkityt kentät ovat pakollisia.
      </p>

      <Choice form={form} name="palvelu" columns="sm:grid-cols-2" />
      <Choice form={form} name="ajoneuvo" columns="grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3" />

      <div className="grid gap-6 sm:grid-cols-2">
        <TextField form={form} name="malli" hint="Esim. Toyota Corolla 2017" />
        {form.isVisible('yritys') && <TextField form={form} name="yritys" />}
        <TextField form={form} name="ajankohta" hint="Esim. ensi viikolla tai toukokuussa" className={form.isVisible('yritys') ? 'sm:col-span-2' : ''} />
        <TextField
          form={form}
          name="lisatiedot"
          textarea
          hint="Esim. pinnan kunto, tahrat, hajut tai teippauksen idea."
          className="sm:col-span-2"
        />
      </div>

      <fieldset className="border-t border-ink/15 pt-8">
        <legend className="float-left w-full text-lg font-bold text-ink">Yhteystietosi</legend>
        <div className="clear-both grid gap-6 pt-4 sm:grid-cols-2">
          <TextField form={form} name="nimi" className="sm:col-span-2" />
          <TextField form={form} name="puhelin" hint="Soitamme tai lähetämme tarjouksen." />
          <TextField form={form} name="email" />
        </div>
      </fieldset>

      <Honeypot form={form} />

      <div className="space-y-5 border-t border-ink/15 pt-8">
        <p className="text-sm leading-relaxed text-muted">
          Tietojasi käytetään vain tarjouspyyntöön vastaamiseen. Tarjouspyyntö ei sido sinua mihinkään.
        </p>
        <button {...form.submitProps} className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
          {form.isSubmitting ? 'Lähetetään…' : 'Lähetä tarjouspyyntö'}
          {!form.isSubmitting && <ArrowRight aria-hidden="true" className="size-4.5" strokeWidth={2.4} />}
        </button>
        <FormStatusMessage
          form={form}
          className={`focus:outline-none ${
            done ? 'flex items-start gap-3 border-l-4 border-ink bg-fog p-5 font-semibold text-ink' : form.status.type === 'error' ? 'border-l-4 border-[#b3261e] bg-white p-5 font-semibold text-[#b3261e]' : 'text-muted'
          }`}
        />
        {form.status.type === 'error' && (
          <p className="flex items-center gap-2 text-sm text-muted">
            <AlertCircle aria-hidden="true" className="size-4" /> Voit myös soittaa suoraan numeroon 050 369 4790.
          </p>
        )}
      </div>
    </form>
  )
}
