import { asset } from '../../utils/asset';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { ArrowRight, Leaf } from 'lucide-react';
import { loginSchema, type LoginValues } from '../../utils/validation';
import { Field, Input } from '../../components/ui/FormField';
import { useAuthStore } from '../../stores/useAuthStore';
import { useSeo } from '../../hooks/useSeo';
import { toast } from '../../stores/useToastStore';

const AuthFrame = ({ children, imageAlt }: { children: React.ReactNode; imageAlt: string }) => (
  <div className="auth-layout">
    <div className="auth-media">
      <img src={asset('/images/brand/story.webp')} alt={imageAlt} />
      <p className="auth-media__caption">“A nursery should tell you the truth about what a plant needs.”</p>
    </div>
    <div className="auth-form-wrap">{children}</div>
  </div>
);

export const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const signIn = useAuthStore((s) => s.signIn);
  const from = (location.state as { from?: string } | null)?.from ?? '/account';

  useSeo({ title: 'Sign in | VERDANT', description: 'Sign in to your VERDANT account (demo).' });

  const { register, handleSubmit, formState: { errors } } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: 'ayesha@example.com', password: '' },
  });

  return (
    <AuthFrame imageAlt="Inside the nursery greenhouse">
      <form
        className="auth-form"
        onSubmit={handleSubmit((values) => {
          signIn(values.email, 'Demo Customer');
          toast('Signed in', 'Demo session started');
          navigate(from, { replace: true });
        })}
        noValidate
      >
        <span className="index-mark">Account · Demo</span>
        <h1>Welcome back.</h1>
        <p className="muted small">Sign in to see orders, addresses and saved plants. No password is stored by this demo.</p>
        <Field label="Email" htmlFor="login-email" error={errors.email?.message}>
          <Input id="login-email" type="email" autoComplete="email" {...register('email')} />
        </Field>
        <Field label="Password" htmlFor="login-password" error={errors.password?.message} hint="Any 6+ characters work in this demo.">
          <Input id="login-password" type="password" autoComplete="current-password" {...register('password')} />
        </Field>
        <button className="btn btn--primary btn--block" type="submit">Sign in <ArrowRight size={15} /></button>
        <div className="auth-demo">
          <strong>Demo access</strong>
          <span>Use any email and a 6+ character password, or continue with the demo customer.</span>
          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={() => {
              signIn('ayesha@example.com', 'Ayesha Khan');
              toast('Signed in as the demo customer', 'Ayesha Khan');
              navigate(from, { replace: true });
            }}
          >
            Continue as demo customer
          </button>
        </div>
        <p className="auth-form__alt">New here? <Link to="/account/register">Create a demo account</Link> · <Link to="/admin/login">Admin entry</Link></p>
        <p className="tiny muted row gap-2"><Leaf size={12} /> Authentication is simulated until connected to a backend.</p>
      </form>
    </AuthFrame>
  );
};

const registerSchema = z
  .object({
    fullName: z.string().min(2, 'Enter your name'),
    email: z.email('Enter a valid email'),
    phone: z.string().regex(/^(\+92[\s-]?|0)?3\d{2}[\s-]?\d{7}$/, 'Use a Pakistani mobile number'),
    password: z.string().min(8, 'At least 8 characters'),
    confirm: z.string(),
    accept: z.literal(true, { message: 'Please accept the demo terms' }),
  })
  .refine((d) => d.password === d.confirm, { path: ['confirm'], message: 'Passwords do not match' });
type RegisterValues = z.infer<typeof registerSchema>;

export const Register = () => {
  const navigate = useNavigate();
  const signIn = useAuthStore((s) => s.signIn);
  useSeo({ title: 'Create an account | VERDANT', description: 'Create a demo VERDANT account.' });

  const { register, handleSubmit, formState: { errors } } = useForm<RegisterValues>({ resolver: zodResolver(registerSchema) });

  return (
    <AuthFrame imageAlt="Inside the nursery greenhouse">
      <form
        className="auth-form"
        onSubmit={handleSubmit((values) => {
          signIn(values.email, values.fullName);
          toast('Account created', 'A demo session, stored in this browser');
          navigate('/account');
        })}
        noValidate
      >
        <span className="index-mark">Account · Demo</span>
        <h1>Join the collection.</h1>
        <p className="muted small">A local demo profile. Nothing is sent anywhere and no password is saved.</p>
        <Field label="Full name" htmlFor="reg-name" error={errors.fullName?.message}>
          <Input id="reg-name" autoComplete="name" {...register('fullName')} />
        </Field>
        <Field label="Email" htmlFor="reg-email" error={errors.email?.message}>
          <Input id="reg-email" type="email" autoComplete="email" {...register('email')} />
        </Field>
        <Field label="Phone" htmlFor="reg-phone" error={errors.phone?.message}>
          <Input id="reg-phone" placeholder="+92 300 1234567" {...register('phone')} />
        </Field>
        <div className="form-grid">
          <Field label="Password" htmlFor="reg-password" error={errors.password?.message}>
            <Input id="reg-password" type="password" autoComplete="new-password" {...register('password')} />
          </Field>
          <Field label="Confirm" htmlFor="reg-confirm" error={errors.confirm?.message}>
            <Input id="reg-confirm" type="password" autoComplete="new-password" {...register('confirm')} />
          </Field>
        </div>
        <label className="check">
          <input type="checkbox" {...register('accept')} />
          <span>I understand this is a demo and no real account or data transmission is involved.</span>
        </label>
        {errors.accept && <span className="field__error">{errors.accept.message}</span>}
        <button className="btn btn--primary btn--block" type="submit">Create demo account</button>
        <p className="auth-form__alt">Already have one? <Link to="/account/login">Sign in</Link></p>
      </form>
    </AuthFrame>
  );
};
