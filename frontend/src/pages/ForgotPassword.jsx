import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { forgotPassword } from '@/api.jsx';
import { toast } from 'sonner';
import ActionButton from '@/components/ActionButton.jsx';
import { Mail, ArrowLeft } from 'lucide-react';

const inputClass =
  'w-full min-h-[48px] bg-paper border border-rule-2 rounded-none pl-11 pr-4 py-3 text-base text-ink placeholder:text-ink-muted/70 outline-2 outline-transparent outline-offset-[-2px] focus-visible:outline-focus focus:border-ink transition-colors duration-150';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await forgotPassword(email);
      setSubmitted(true);
      toast.success('Reset link dispatched');
    } catch (error) {
      toast.error(
        error.response?.data?.detail ||
          error.response?.data?.message ||
          'Failed to send reset email'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      data-testid="forgot-password-page"
      className="min-h-[calc(100dvh-73px)] flex items-center justify-center px-4 py-16 bg-paper"
    >
      <div className="max-w-md w-full">
        <div className="bg-paper-2 border-t-4 border-ink border-x border-b border-x-rule border-b-rule p-8 md:p-10">
          <h1 className="editorial-display text-4xl text-ink mb-2">
            Reset Password
          </h1>
          <p className="text-ink-2 mb-8">
            {submitted
              ? 'Check your inbox for a link to reset your password.'
              : 'Enter your email address to receive a password reset link.'}
          </p>

          {!submitted ? (
            <form
              onSubmit={handleSubmit}
              data-testid="forgot-password-form"
              className="space-y-6"
            >
              <div>
                <label
                  htmlFor="email"
                  className="editorial-label block text-sm text-ink mb-2"
                >
                  Email Address
                </label>
                <div className="relative">
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    data-testid="forgot-password-email-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className={inputClass}
                    placeholder="name@example.com"
                  />
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted w-4 h-4" strokeWidth={1.75} />
                </div>
              </div>

              <ActionButton
                type="submit"
                data-testid="forgot-password-submit-button"
                disabled={loading}
                fullWidth
              >
                {loading ? 'Sending link…' : 'Send Reset Link'}
              </ActionButton>
            </form>
          ) : (
            <div className="space-y-6">
              <div className="border-l-2 border-signal bg-paper p-4 text-sm text-ink-2">
                We’ve sent a password reset email to <strong className="text-ink">{email}</strong>. The link will expire in 15 minutes.
              </div>
              <ActionButton
                variant="secondary"
                onClick={() => setSubmitted(false)}
                fullWidth
              >
                Resend Link
              </ActionButton>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-rule text-center">
            <Link
              to="/login"
              data-testid="forgot-password-login-link"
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

export default ForgotPassword;
