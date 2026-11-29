import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { signup as apiSignup } from '@/api.jsx';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { Eye, EyeOff } from 'lucide-react';
import ActionButton from '@/components/ActionButton.jsx';

const inputClass =
  'w-full min-h-[48px] bg-paper border border-rule-2 rounded-none px-4 py-3 text-base text-ink placeholder:text-ink-muted/70 outline-2 outline-transparent outline-offset-[-2px] focus-visible:outline-focus focus:border-ink transition-colors duration-150';

const Signup = () => {
  const { login } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = await apiSignup(email, password, name);
      login(data.user, data.access_token, data.refresh_token);
      toast.success('Account created');
      navigate('/survey', { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      data-testid="signup-page"
      className="min-h-[calc(100dvh-73px)] flex items-center justify-center px-4 py-16 bg-paper"
    >
      <div className="max-w-md w-full">
        <div className="bg-paper-2 border-t-4 border-ink border-x border-b border-x-rule border-b-rule p-8 md:p-10">
          <h1 className="editorial-display text-4xl text-ink mb-2">
            Create Account
          </h1>
          <p className="text-ink-2 mb-8">
            Start your personalised travel guide.
          </p>

          <form
            onSubmit={handleSubmit}
            data-testid="signup-form"
            className="space-y-6"
          >
            <div>
              <label
                htmlFor="name"
                className="editorial-label block text-sm text-ink mb-2"
              >
                Full Name
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                data-testid="signup-name-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className={inputClass}
                placeholder="Meera Nair"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="editorial-label block text-sm text-ink mb-2"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                data-testid="signup-email-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className={inputClass}
                placeholder="name@example.com"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="editorial-label block text-sm text-ink mb-2"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  data-testid="signup-password-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className={`${inputClass} pr-12`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-0 top-0 h-full min-w-[44px] flex items-center justify-center text-ink-muted hover:text-ink transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-[-2px]"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" strokeWidth={1.75} />
                  ) : (
                    <Eye className="w-4 h-4" strokeWidth={1.75} />
                  )}
                </button>
              </div>
              <p className="editorial-label text-xs text-ink-muted mt-1.5 min-h-[1lh]">
                Minimum 6 characters
              </p>
            </div>

            <ActionButton
              type="submit"
              data-testid="signup-submit-button"
              disabled={loading}
              fullWidth
            >
              {loading ? 'Creating account…' : 'Create Account'}
            </ActionButton>
          </form>

          <div className="mt-8 pt-6 border-t border-rule text-center">
            <p className="text-sm text-ink-2">
              Already have an account?{' '}
              <Link
                to="/login"
                data-testid="signup-login-link"
                className="editorial-label text-ink underline hover:decoration-signal"
              >
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
