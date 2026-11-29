import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login as apiLogin } from '@/api.jsx';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { Eye, EyeOff } from 'lucide-react';
import ActionButton from '@/components/ActionButton.jsx';

const inputClass =
  'w-full min-h-[48px] bg-paper border border-rule-2 rounded-none px-4 py-3 text-base text-ink placeholder:text-ink-muted/70 outline-2 outline-transparent outline-offset-[-2px] focus-visible:outline-focus focus:border-ink transition-colors duration-150';

const Login = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = await apiLogin(email, password);
      login(data.user, data.access_token, data.refresh_token);
      toast.success('Logged in');
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      data-testid="login-page"
      className="min-h-[calc(100dvh-73px)] flex items-center justify-center px-4 py-16 bg-paper"
    >
      <div className="max-w-md w-full">
        <div className="bg-paper-2 border-t-4 border-ink border-x border-b border-x-rule border-b-rule p-8 md:p-10">
          <h1 className="editorial-display text-4xl text-ink mb-2">
            Welcome Back
          </h1>
          <p className="text-ink-2 mb-8">
            Login to continue your journey.
          </p>

          <form
            onSubmit={handleSubmit}
            data-testid="login-form"
            className="space-y-6"
          >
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
                data-testid="login-email-input"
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
                  autoComplete="current-password"
                  data-testid="login-password-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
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
              <div className="flex justify-end mt-2">
                <Link
                  to="/forgot-password"
                  data-testid="login-forgot-password-link"
                  className="editorial-label text-xs text-ink-2 hover:text-ink underline-offset-4 decoration-rule-2 hover:decoration-signal transition-colors duration-150"
                >
                  Forgot password?
                </Link>
              </div>
            </div>

            <ActionButton
              type="submit"
              data-testid="login-submit-button"
              disabled={loading}
              fullWidth
            >
              {loading ? 'Logging in…' : 'Login'}
            </ActionButton>
          </form>

          <div className="mt-8 pt-6 border-t border-rule text-center">
            <p className="text-sm text-ink-2">
              Don’t have an account?{' '}
              <Link
                to="/signup"
                data-testid="login-signup-link"
                className="editorial-label text-ink underline hover:decoration-signal"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
