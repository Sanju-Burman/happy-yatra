import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { submitSurvey } from '@/api.jsx';
import { toast } from 'sonner';
import {
  BriefcaseBusiness,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Crown,
  Heart,
  Landmark,
  Leaf,
  Luggage,
  Mountain,
  Palmtree,
  Plane,
  Sparkles,
  Users,
  Utensils,
  Wallet,
  Waves,
} from 'lucide-react';
import ActionButton from '@/components/ActionButton.jsx';

const Survey = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loadingMessageIndex, setLoadingMessageIndex] = useState(0);
  const [formData, setFormData] = useState({
    interests: [],
    budget: '',
    travelStyle: '',
    activities: [],
  });

  const loadingMessages = [
    'Analyzing your travel personality…',
    'Finding perfect destinations…',
  ];

  const budgetOptions = [
    { value: 'budget', title: 'Smart Escape', description: 'Charming stays, local favorites, and great value.', icon: Wallet },
    { value: 'moderate', title: 'Comfort Seeker', description: 'Balanced hotels, memorable meals, and smooth pacing.', icon: Luggage },
    { value: 'expensive', title: 'Premium Journey', description: 'Boutique properties, elevated routes, and curated moments.', icon: Compass },
    { value: 'luxury', title: 'Signature Luxury', description: 'Exceptional stays, private touches, and refined experiences.', icon: Crown },
  ];

  const travelStyleOptions = [
    { value: 'Solo', title: 'Solo Reset', description: 'Independent days with space to wander.', icon: Plane },
    { value: 'Couple', title: 'Couple Retreat', description: 'Romantic pacing with memorable shared moments.', icon: Heart },
    { value: 'Family', title: 'Family Ready', description: 'Comfortable plans that work for every age.', icon: Users },
    { value: 'Friends', title: 'Friends Getaway', description: 'High-energy routes with room for spontaneity.', icon: Sparkles },
    { value: 'Business', title: 'Business Blend', description: 'Efficient travel with polished downtime.', icon: BriefcaseBusiness },
  ];

  const interestOptions = [
    { value: 'Beach', title: 'Beaches', icon: Waves },
    { value: 'Adventure', title: 'Adventure', icon: Mountain },
    { value: 'Culture', title: 'Culture', icon: Landmark },
    { value: 'Nature', title: 'Nature', icon: Leaf },
    { value: 'Food', title: 'Food', icon: Utensils },
    { value: 'History', title: 'History', icon: Landmark },
    { value: 'Luxury', title: 'Luxury', icon: Crown },
    { value: 'Wildlife', title: 'Wildlife', icon: Palmtree },
    { value: 'Photography', title: 'Photography', icon: Camera },
  ];

  const steps = [
    {
      title: 'How should your journey feel financially?',
      description: 'Pick the comfort level you want your recommendations to respect.',
      key: 'budget',
      testIdPrefix: 'budget',
      multi: false,
      options: budgetOptions,
    },
    {
      title: 'Who are we planning this for?',
      description: 'Your route changes when the trip is a reset, a retreat, or a shared adventure.',
      key: 'travelStyle',
      testIdPrefix: 'travel-style',
      multi: false,
      options: travelStyleOptions,
    },
    {
      title: 'What should your itinerary orbit around?',
      description: 'Choose every theme that should shape your recommendations.',
      key: 'interests',
      testIdPrefix: 'interest',
      multi: true,
      options: interestOptions,
    },
  ];

  const totalSteps = steps.length;
  const activeStep = steps[step];
  const progress = (step + 1) / totalSteps;

  const handleInterestToggle = (interest) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleOptionSelect = (value) => {
    if (activeStep.multi) {
      handleInterestToggle(value);
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [activeStep.key]: value,
    }));
  };

  const isStepComplete = () => {
    if (activeStep.key === 'budget') return Boolean(formData.budget);
    if (activeStep.key === 'travelStyle') return Boolean(formData.travelStyle);
    return formData.interests.length > 0;
  };

  const handleNext = () => {
    if (activeStep.key === 'budget' && !formData.budget) {
      toast.error('Please select a budget level');
      return;
    }
    if (activeStep.key === 'travelStyle' && !formData.travelStyle) {
      toast.error('Please select a travel style');
      return;
    }
    if (activeStep.key === 'interests' && formData.interests.length === 0) {
      toast.error('Please select at least one interest');
      return;
    }
    if (step < totalSteps - 1) {
      setStep((currentStep) => currentStep + 1);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep((currentStep) => currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    if (formData.interests.length === 0) {
      toast.error('Please select at least one interest');
      return;
    }

    setLoading(true);
    setLoadingMessageIndex(0);

    try {
      await submitSurvey({
        ...formData,
        activities: formData.interests,
      });
      toast.success('Preferences saved');
      await new Promise((resolve) => setTimeout(resolve, 1800));
      setLoadingMessageIndex(1);
      await new Promise((resolve) => setTimeout(resolve, 1800));
      navigate('/recommendations', { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Failed to submit survey');
      setLoading(false);
    }
  };

  const isOptionSelected = (value) => {
    if (activeStep.multi) {
      return formData.interests.includes(value);
    }
    return formData[activeStep.key] === value;
  };

  if (loading) {
    return (
      <div data-testid="survey-loading" className="min-h-[calc(100dvh-73px)] flex items-center justify-center px-4 py-16 bg-paper">
        <div className="w-full max-w-2xl bg-paper-2 border-t-4 border-ink border-x border-b border-x-rule border-b-rule p-10 md:p-14 text-center">
          <Sparkles className="h-8 w-8 text-signal mx-auto mb-6" strokeWidth={1.75} />
          <h1 className="editorial-display text-3xl md:text-5xl text-ink mx-auto">
            {loadingMessages[loadingMessageIndex]}
          </h1>
          <p className="mt-4 text-ink-2 max-w-md mx-auto">
            Your preferences are being translated into a destination shortlist.
          </p>
          <div className="mx-auto mt-8 h-1 max-w-md overflow-hidden bg-paper-3">
            <div
              className="h-full bg-signal origin-left transition-transform duration-500"
              style={{ transform: `scaleX(${loadingMessageIndex === 0 ? 0.55 : 1})` }}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div data-testid="survey-page" className="min-h-[calc(100dvh-73px)] py-12 md:py-16 bg-paper">
      <div className="container max-w-5xl">
        {/* Progress */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-2 editorial-label text-sm text-ink-muted">
            <span>Step {step + 1} of {totalSteps}</span>
            <span className="num">{Math.round(progress * 100)}%</span>
          </div>
          <div className="h-1 w-full overflow-hidden bg-paper-3">
            <div
              className="bg-ink h-1 w-full origin-left transition-transform duration-300"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
        </div>

        {/* Step Content */}
        <div className="editorial-well border-t-4 border-t-ink border-x border-b border-x-rule border-b-rule p-6 md:p-10 mb-8">
          <div data-testid={`survey-step-${step + 1}`}>
            <div className="mb-8 max-w-2xl">
              <h1 className="editorial-display text-3xl md:text-5xl text-ink">
                {activeStep.title}
              </h1>
              <p className="mt-3 text-base md:text-lg text-ink-2">
                {activeStep.description}
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {activeStep.options.map(({ value, title, description, icon }) => {
                const selected = isOptionSelected(value);

                return (
                  <button
                    key={value}
                    type="button"
                    data-testid={`${activeStep.testIdPrefix}-${value.toLowerCase().replace(' ', '-')}`}
                    onClick={() => handleOptionSelect(value)}
                    aria-pressed={selected}
                    className={`min-h-32 border p-5 text-left transition-colors duration-150 cursor-pointer rounded-none focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-[-2px] ${
                      selected
                        ? 'border-ink bg-paper border-l-4 border-l-signal'
                        : 'border-rule bg-paper hover:border-ink'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2.5">
                        {React.createElement(icon, {
                          className: `h-4 w-4 shrink-0 ${selected ? 'text-signal' : 'text-ink-muted'}`,
                          strokeWidth: 1.75,
                        })}
                        <span className="editorial-display text-xl text-ink">{title}</span>
                      </div>
                      {selected && (
                        <Check className="h-4 w-4 text-signal shrink-0 mt-1" strokeWidth={2} />
                      )}
                    </div>
                    {description && (
                      <p className="mt-2 text-sm leading-6 text-ink-2">{description}</p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between gap-4">
          {step > 0 && (
            <ActionButton
              onClick={handleBack}
              data-testid="survey-back-button"
              variant="secondary"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.75} /> Back
            </ActionButton>
          )}

          <div className="flex-1" />

          {step < totalSteps - 1 ? (
            <ActionButton
              onClick={handleNext}
              disabled={!isStepComplete()}
              data-testid="survey-next-button"
            >
              Next <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
            </ActionButton>
          ) : (
            <ActionButton
              onClick={handleSubmit}
              data-testid="survey-submit-button"
              disabled={loading}
            >
              {loading ? 'Submitting…' : 'Submit'}
            </ActionButton>
          )}
        </div>
      </div>
    </div>
  );
};

export default Survey;
