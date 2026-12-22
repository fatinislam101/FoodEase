import { type FormEvent, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, Loader2, Lock, Mail, User } from 'lucide-react';
import { FoodEaseLogo } from '../components/common/FoodEaseLogo';
import { useAuth } from '../context/AuthContext';

interface LocationState {
  from?: { pathname?: string };
}

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const fromPath = (location.state as LocationState | null)?.from?.pathname || '/';

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      await register({
        username: username.trim(),
        email: email.trim(),
        password,
      });
      navigate(fromPath, { replace: true });
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Registration failed. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-md rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
      <div className="mb-6">
        <FoodEaseLogo size="lg" />
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-[var(--color-text-primary)]">
          Create your account
        </h1>
        <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
          Join FoodEase to order from top Bangladeshi kitchens.
        </p>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="mb-4 flex items-center gap-2 rounded-xl border border-[var(--color-primary)]/30 bg-[var(--color-soft-red)] px-3.5 py-2.5 text-xs text-[var(--color-primary-hover)] sm:text-sm"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
        <div className="space-y-1.5">
          <label
            htmlFor="register-username"
            className="flex items-center gap-1.5 text-xs font-semibold text-[var(--color-text-primary)]"
          >
            <User className="h-3.5 w-3.5 text-[var(--color-primary)]" />
            Username
          </label>
          <input
            id="register-username"
            type="text"
            required
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Choose a username"
            className="w-full rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:border-[var(--color-primary)] focus:bg-[var(--color-surface)] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="register-email"
            className="flex items-center gap-1.5 text-xs font-semibold text-[var(--color-text-primary)]"
          >
            <Mail className="h-3.5 w-3.5 text-[var(--color-primary)]" />
            Email Address
          </label>
          <input
            id="register-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:border-[var(--color-primary)] focus:bg-[var(--color-surface)] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="register-password"
            className="flex items-center gap-1.5 text-xs font-semibold text-[var(--color-text-primary)]"
          >
            <Lock className="h-3.5 w-3.5 text-[var(--color-primary)]" />
            Password
          </label>
          <input
            id="register-password"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimum 8 characters"
            className="w-full rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:border-[var(--color-primary)] focus:bg-[var(--color-surface)] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-[var(--radius-button)] bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)] disabled:opacity-50"
        >
          {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
          {isSubmitting ? 'Creating account...' : 'Register'}
        </button>
      </form>

      <p className="mt-5 text-center text-xs text-[var(--color-text-secondary)]">
        Already have an account?{' '}
        <Link
          to="/login"
          state={location.state}
          className="font-semibold text-[var(--color-primary)] hover:underline"
        >
          Sign in
        </Link>
      </p>
    </section>
  );
}
