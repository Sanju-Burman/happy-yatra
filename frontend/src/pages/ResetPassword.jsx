import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { resetPassword } from '@/api.jsx';
import { toast } from 'sonner';
import { Eye, EyeOff, Lock, ArrowLeft } from 'lucide-react';
import ActionButton from '@/components/ActionButton.jsx';

const inputClass =
  'w-full min-h-[48px] bg-paper border border-rule-2 rounded-none pl-11 pr-12 py-3 text-base text-ink placeholder:text-ink-muted/70 outline-2 outline-transparent outline-offset-[-2px] focus-visible:outline-focus focus:border-ink transition-colors duration-150';

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      toast.error('Password reset token is missing from the link');
      return;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      await resetPassword(token, password);
      toast.success('Password reset complete. Please log in with your new password.');
      navigate('/login');
    } catch (error) {
      toast.error(
        error.response?.data?.detail ||
        error.response?.data?.message ||
        'Failed to reset password'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      data-testid="reset-password-page"
      className="min-h-[calc(100dvh-73px)] flex items-center justify-center px-4 py-16 bg-paper"
    >
      <div className="max-w-md w-full">
        <div className="bg-paper-2 border-t-4 border-ink border-x border-b border-x-rule border-b-rule p-8 md:p-10">
          <h1 className="editorial-display text-4xl text-ink mb-2">
            New Password
          </h1>
          <p className="text-ink-2 mb-8">
            Create a secure new password for your account.
          </p>

          {!token ? (
            <div className="space-y-6">
              <div className="border-l-2 border-destructive bg-paper p-4 text-sm text-destructive">
                Invalid reset link. The token is missing. Please request a new link.
              </div>
              <ActionButton to="/forgot-password" fullWidth>
                Request New Link
              </ActionButton>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              data-testid="reset-password-form"
              className="space-y-6"
            >
              <div>
                <label
                  htmlFor="password"
                  className="editorial-label block text-sm text-ink mb-2"
                >
                  New Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    data-testid="reset-password-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                    className={inputClass}
                    placeholder="••••••••"
                  />
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted w-4 h-4" strokeWidth={1.75} />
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

              <div>
                <label
                  htmlFor="confirm-password"
                  className="editorial-label block text-sm text-ink mb-2"
                >
                  Confirm New Password
                </label>
                <div className="relative">
                  <input
                    id="confirm-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    data-testid="reset-confirm-password-input"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className={inputClass}
                    placeholder="••••••••"
                  />
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted w-4 h-4" strokeWidth={1.75} />
                </div>
              </div>

              <ActionButton
                type="submit"
                data-testid="reset-submit-button"
                disabled={loading}
                fullWidth
              >
                {loading ? 'Resetting password…' : 'Reset Password'}
              </ActionButton>
            </form>
          )}

          <div className="mt-8 pt-6 border-t border-rule text-center">
            <Link
              to="/login"
              className="editorial-label inline-flex items-center gap-2 text-ink hover:text-signal text-sm transition-colors duration-150"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.75} /> Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
