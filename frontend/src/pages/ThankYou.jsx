import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Sparkles } from 'lucide-react';
import ActionButton from '@/components/ActionButton.jsx';

const ThankYou = () => {
  const navigate = useNavigate();

  return (
    <div
      data-testid="thank-you-page"
      className="min-h-[calc(100dvh-73px)] flex items-center justify-center px-4 py-16 bg-paper"
    >
      <div className="max-w-xl w-full">
        <div className="bg-paper-2 border-t-4 border-ink border-x border-b border-x-rule border-b-rule p-10 md:p-14 text-center">
          <CheckCircle className="w-10 h-10 text-signal mx-auto mb-6" strokeWidth={1.75} />

          <h1 className="editorial-display text-4xl md:text-5xl text-ink mb-4 mx-auto">
            Thank You
          </h1>
          <p className="text-ink-2 text-lg mb-8 leading-relaxed mx-auto">
            Your preferences are saved. We’re preparing personalised destination recommendations for you.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ActionButton
              onClick={() => navigate('/recommendations')}
              data-testid="thank-you-recommendations-button"
            >
              <Sparkles className="w-4 h-4" strokeWidth={1.75} /> View Recommendations
            </ActionButton>
            <ActionButton
              onClick={() => navigate('/')}
              data-testid="thank-you-home-button"
              variant="secondary"
            >
              Back to Home
            </ActionButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;
