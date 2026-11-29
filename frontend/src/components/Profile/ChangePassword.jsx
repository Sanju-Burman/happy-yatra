import React, { useState } from 'react';
import { KeyRound, Save, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import { changePassword } from '@/api.jsx';
import ActionButton from '@/components/ActionButton.jsx';

const inputClass =
  'w-full min-h-[44px] border border-rule-2 bg-paper pl-3.5 pr-11 py-2 text-sm text-ink placeholder:text-ink-muted/70 rounded-none outline-2 outline-transparent outline-offset-[-2px] focus-visible:outline-focus focus:border-ink transition-colors duration-150';

const ChangePassword = () => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (newPassword.length < 6) {
      toast.error('New password must be at least 6 characters');
      return;
    }

    if (newPassword !== confirmNewPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      await changePassword(oldPassword, newPassword);
      toast.success('Password updated');
      setOldPassword('');
      setNewPassword('');
      setConfirmNewPassword('');
    } catch (error) {
      toast.error(
        error.response?.data?.detail ||
          error.response?.data?.message ||
          'Failed to update password'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-paper-2 border-t-4 border-ink border-x border-b border-x-rule border-b-rule p-6 md:p-8">
      <div className="mb-6 flex items-start gap-3">
        <KeyRound className="h-5 w-5 text-signal mt-1 shrink-0" strokeWidth={1.75} />
        <div>
          <h2 className="editorial-display text-2xl text-ink">
            Update Password
          </h2>
          <p className="text-sm text-ink-2 mt-1">
            Keep your account secure with a current password.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} autoComplete="off" className="space-y-5">
        <div>
          <label
            htmlFor="old-password"
            className="editorial-label text-sm text-ink"
          >
            Current Password
          </label>
          <div className="relative mt-2">
            <input
              id="old-password"
              type={showOldPassword ? 'text' : 'password'}
              value={oldPassword}
              onChange={(event) => setOldPassword(event.target.value)}
              required
              autoComplete="new-password"
              className={inputClass}
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowOldPassword(!showOldPassword)}
              aria-label={showOldPassword ? 'Hide current password' : 'Show current password'}
              className="absolute right-0 top-0 h-full min-w-[44px] flex items-center justify-center text-ink-muted hover:text-ink transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-[-2px]"
            >
              {showOldPassword ? (
                <EyeOff className="w-4 h-4" strokeWidth={1.75} />
              ) : (
                <Eye className="w-4 h-4" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        <div>
          <label
            htmlFor="new-password"
            className="editorial-label text-sm text-ink"
          >
            New Password
          </label>
          <div className="relative mt-2">
            <input
              id="new-password"
              type={showNewPassword ? 'text' : 'password'}
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              required
              minLength={6}
              autoComplete="new-password"
              className={inputClass}
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowNewPassword(!showNewPassword)}
              aria-label={showNewPassword ? 'Hide new password' : 'Show new password'}
              className="absolute right-0 top-0 h-full min-w-[44px] flex items-center justify-center text-ink-muted hover:text-ink transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-[-2px]"
            >
              {showNewPassword ? (
                <EyeOff className="w-4 h-4" strokeWidth={1.75} />
              ) : (
                <Eye className="w-4 h-4" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        <div>
          <label
            htmlFor="confirm-new-password"
            className="editorial-label text-sm text-ink"
          >
            Confirm New Password
          </label>
          <div className="relative mt-2">
            <input
              id="confirm-new-password"
              type={showConfirmPassword ? 'text' : 'password'}
              value={confirmNewPassword}
              onChange={(event) => setConfirmNewPassword(event.target.value)}
              required
              autoComplete="new-password"
              className={inputClass}
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
              className="absolute right-0 top-0 h-full min-w-[44px] flex items-center justify-center text-ink-muted hover:text-ink transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-[-2px]"
            >
              {showConfirmPassword ? (
                <EyeOff className="w-4 h-4" strokeWidth={1.75} />
              ) : (
                <Eye className="w-4 h-4" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-rule pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-muted editorial-label">
            Minimum 6 characters.
          </p>
          <ActionButton type="submit" size="sm" disabled={loading}>
            <Save className="h-4 w-4" strokeWidth={1.75} />
            {loading ? 'Updating…' : 'Update Password'}
          </ActionButton>
        </div>
      </form>
    </section>
  );
};

export default ChangePassword;
