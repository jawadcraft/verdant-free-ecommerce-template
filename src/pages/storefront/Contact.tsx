import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useSeo } from '../../hooks/useSeo';
import { PageIntro } from '../../components/common/PageIntro';
import { Field, Input, Textarea } from '../../components/ui/FormField';
import { contactSchema, type ContactValues } from '../../utils/validation';
import { toast } from '../../stores/useToastStore';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { brand } from '../../config/brand';

const Contact = () => {
  const settings = useCatalogStore((s) => s.settings);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });

  useSeo({
    title: 'Contact the Nursery | VERDANT',
    description: 'Contact VERDANT about an order, a plant, delivery or wholesale. Demo contact form.',
    canonicalPath: '/contact',
  });

  const onSubmit = (values: ContactValues) => {
    toast('Message recorded', `Thanks ${values.name}. This demo does not send email yet.`, 'info');
    reset();
  };

  return (
    <>
      <PageIntro
        index="Say hello"
        title="Questions, plants, orders."
        description="Tell us what you are trying to grow, or what went wrong. Include an order reference if you have one."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <div className="container contact-layout">
        <div className="contact-info">
          <div className="contact-info__block">
            <h3>Email</h3>
            <a href={`mailto:${settings.supportEmail}`} className="row gap-2 serif" style={{ fontSize: 'var(--text-xl)' }}>
              <Mail size={18} /> {settings.supportEmail}
            </a>
            <p className="small muted">Orders and plant care: reply within one working day.</p>
          </div>
          <div className="contact-info__block">
            <h3>Phone / WhatsApp</h3>
            <a href={`tel:${settings.supportPhone.replace(/\s/g, '')}`} className="row gap-2 serif" style={{ fontSize: 'var(--text-xl)' }}>
              <Phone size={18} /> {settings.supportPhone}
            </a>
            <p className="small muted">Mon–Sat, 9:00–18:00 PKT. A human, usually near a plant.</p>
          </div>
          <div className="contact-info__block">
            <h3>Nursery & studio</h3>
            <p className="row gap-2"><MapPin size={16} /> {settings.address}</p>
            <p className="row gap-2 small muted"><Clock size={15} /> {brand.hours[0].day}, {brand.hours[0].value} PKT</p>
            <p className="tiny muted">Nursery visits by appointment only.</p>
          </div>
          <div className="notice notice--demo">
            <span>
              This is a demo storefront. The contact form records a message locally and does not send email.
              Contact details are editable placeholders, not a real business.
            </span>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <h2 className="display-sm" style={{ fontSize: 'var(--text-2xl)' }}>Send a note</h2>
          <div className="form-grid">
            <Field label="Your name" htmlFor="contact-name" error={errors.name?.message}>
              <Input id="contact-name" autoComplete="name" {...register('name')} aria-invalid={Boolean(errors.name)} />
            </Field>
            <Field label="Email" htmlFor="contact-email" error={errors.email?.message}>
              <Input id="contact-email" type="email" autoComplete="email" {...register('email')} aria-invalid={Boolean(errors.email)} />
            </Field>
            <Field label="Subject" htmlFor="contact-subject" error={errors.subject?.message} className="span-2">
              <Input id="contact-subject" placeholder="Order question, plant care, delivery…" {...register('subject')} aria-invalid={Boolean(errors.subject)} />
            </Field>
            <Field label="Message" htmlFor="contact-message" error={errors.message?.message} className="span-2">
              <Textarea id="contact-message" rows={6} placeholder="Tell us a little more…" {...register('message')} aria-invalid={Boolean(errors.message)} />
            </Field>
          </div>
          <div className="row between wrap gap-4">
            <span className="tiny muted">We never share your details.</span>
            <button className="btn btn--primary" type="submit">Send message <Send size={14} /></button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Contact;
