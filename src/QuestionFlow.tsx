import { useState, useEffect } from 'react';
import { UserAnswers } from './types';
import { saveAnswers, getAnswers } from './utils';

interface QuestionFlowProps {
  onComplete: (answers: UserAnswers) => void;
  onBack: () => void;
}

const INDECISIVE_STYLES = [
  'i genuinely don\'t care, just pick something',
  'i have opinions but i\'m too tired to voice them',
  'i want options but not too many options',
  'just surprise me, i trust you'
];

export default function QuestionFlow({ onComplete, onBack }: QuestionFlowProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Partial<UserAnswers>>(() => getAnswers());

  const questions = [
    {
      id: 'name',
      text: 'what should we call you?',
      required: true,
      type: 'text' as const,
      placeholder: 'your name (or whatever you go by)',
    },
      {
      id: 'foodLikes',
      text: 'food you actually like',
      required: true,
      type: 'multi-text' as const,
      min: 3,
      placeholder: 'pizza, sushi, tacos...',
      subtext: 'at least 3',
    },
    {
      id: 'foodNos',
      text: 'food no\'s (the ick list)',
      required: false,
      type: 'multi-text' as const,
      placeholder: 'mushrooms, raw fish...',
    },
    {
      id: 'watchLikes',
      text: 'movies/shows you\'d actually watch',
      required: true,
      type: 'multi-text' as const,
      min: 3,
      placeholder: 'the office, inception, stranger things...',
    },
    {
      id: 'watchNos',
      text: 'won\'t watch (hard pass)',
      required: false,
      type: 'multi-text' as const,
      placeholder: 'horror, reality TV...',
    },
    {
      id: 'doLikes',
      text: 'things you\'re down to do',
      required: true,
      type: 'multi-text' as const,
      min: 3,
      placeholder: 'hiking, board games, concerts...',
    },
    {
      id: 'drinkOrder',
      text: 'your usual drink order',
      required: true,
      type: 'text' as const,
      placeholder: 'iced latte, matcha, boba, sparkling water...',
      subtext: 'matcha counts 🍵',
    },
    {
      id: 'indecisiveStyle',
      text: 'your indecisive style (pick your vibe)',
      required: true,
      type: 'radio' as const,
      options: INDECISIVE_STYLES,
    },
    {
      id: 'anythingElse',
      text: 'anything else they should know? (spill the tea)',
      required: false,
      type: 'textarea' as const,
      placeholder: 'any other preferences, quirks, or important notes...',
    },
    {
      id: 'noteForPicker',
      text: 'note for whoever\'s picking (optional but cute)',
      required: false,
      type: 'textarea' as const,
      placeholder: 'a little message for the person choosing for you...',
    },
  ];

  useEffect(() => {
    saveAnswers(answers);
  }, [answers]);

  // Scroll input into view when keyboard appears (mobile)
  useEffect(() => {
    const handleFocus = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 300);
      }
    };

    window.addEventListener('focusin', handleFocus);
    return () => window.removeEventListener('focusin', handleFocus);
  }, [currentQuestion]);

  // Scroll input into view when keyboard appears (mobile)
  useEffect(() => {
    const handleFocus = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 300);
      }
    };

    window.addEventListener('focusin', handleFocus);
    return () => window.removeEventListener('focusin', handleFocus);
  }, [currentQuestion]);

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Validate all required fields before completing
      const requiredFields = questions.filter(q => q.required);
      const allValid = requiredFields.every(q => {
        const value = answers[q.id as keyof UserAnswers];
        if (q.type === 'multi-text') {
          return Array.isArray(value) && value.length >= (q.min || 1);
        }
        return value && String(value).trim().length > 0;
      });

      if (allValid) {
        onComplete(answers as UserAnswers);
      }
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    } else {
      onBack();
    }
  };

  const canProceed = () => {
    const question = questions[currentQuestion];
    if (!question.required) return true;
    
    const value = answers[question.id as keyof UserAnswers];
    if (question.type === 'multi-text') {
      return Array.isArray(value) && value.length >= (question.min || 1);
    }
    return value && String(value).trim().length > 0;
  };

  const handleTextChange = (value: string) => {
    setAnswers({ ...answers, [questions[currentQuestion].id]: value });
  };

  const handleMultiTextChange = (index: number, value: string) => {
    const key = questions[currentQuestion].id as keyof UserAnswers;
    const current = (answers[key] as string[]) || [];
    const updated = [...current];
    updated[index] = value;
    setAnswers({ ...answers, [key]: updated });
  };

  const handleAddMore = () => {
    const key = questions[currentQuestion].id as keyof UserAnswers;
    const current = (answers[key] as string[]) || [];
    setAnswers({ ...answers, [key]: [...current, ''] });
  };

  const handleRemoveItem = (index: number) => {
    const key = questions[currentQuestion].id as keyof UserAnswers;
    const current = (answers[key] as string[]) || [];
    const updated = current.filter((_, i) => i !== index);
    setAnswers({ ...answers, [key]: updated });
  };

  const handleSkip = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      handleNext();
    }
  };

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen flex flex-col px-5 sm:px-6 mobile-safe-top mobile-safe-bottom">
      {/* Sticky Progress bar */}
      <div className="sticky top-0 z-10 bg-beige-light pt-4 pb-3 mb-4 -mx-5 sm:-mx-6 px-5 sm:px-6">
        <div className="h-1.5 bg-beige-warm/40 rounded-full overflow-hidden">
          <div
            className="h-full bg-charcoal transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-sm text-charcoal/60 mt-2 text-center">
          {currentQuestion + 1} of {questions.length} {currentQuestion === questions.length - 1 ? '(almost there!)' : ''}
        </div>
      </div>

      {/* Back button - top left */}
      <div className="mb-6">
        <button
          onClick={handleBack}
          className="text-charcoal/60 active:text-charcoal transition-colors text-base flex items-center gap-2 py-3 px-2 -ml-2 touch-manipulation min-h-[44px]"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          back
        </button>
      </div>

      {/* Question - fills viewport */}
      <div className="flex-1 flex flex-col max-w-[480px] mx-auto w-full fade-in pb-24">
        <div>
          <h2 className="text-2xl sm:text-3xl font-medium text-charcoal leading-relaxed tracking-tight break-words mb-3">
            {question.text}
          </h2>
          {question.subtext && (
            <p className="text-sm text-charcoal/50 mt-2 italic mb-4">
              {question.subtext}
            </p>
          )}
        </div>

        <div className="space-y-4">
          {question.type === 'text' && (
            <input
              type="text"
              value={(answers[question.id as keyof UserAnswers] as string) || ''}
              onChange={(e) => handleTextChange(e.target.value)}
              placeholder={question.placeholder}
              className="w-full h-14 px-5 rounded-lg border border-gray-border bg-beige-warm/30 text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:border-accent-terracotta focus:bg-beige-medium/50 transition-colors text-base touch-manipulation"
              autoFocus
              autoComplete="off"
            />
          )}

          {question.type === 'multi-text' && (
            <div className="space-y-4">
              {(() => {
                const currentAnswers = (answers[question.id as keyof UserAnswers] as string[]) || [];
                const initialCount = question.min || 1;
                const displayCount = Math.max(currentAnswers.length, initialCount);
                const itemsToShow = Array(displayCount).fill('').map((_, i) => currentAnswers[i] || '');
                
                return itemsToShow.map((item, index) => (
                  <div key={index} className="flex gap-3">
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => handleMultiTextChange(index, e.target.value)}
                      placeholder={question.placeholder}
                      className="flex-1 h-14 px-5 rounded-lg border border-gray-border bg-beige-warm/30 text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:border-accent-terracotta focus:bg-beige-medium/50 transition-colors text-base touch-manipulation w-full"
                      autoFocus={index === 0 && currentQuestion === questions.findIndex(q => q.id === question.id)}
                      autoComplete="off"
                    />
                    {currentAnswers.length > initialCount && index >= initialCount && (
                      <button
                        onClick={() => handleRemoveItem(index)}
                        className="px-4 text-charcoal/60 active:text-charcoal transition-colors touch-manipulation min-w-[56px] min-h-[56px] flex items-center justify-center text-2xl"
                      >
                        ×
                      </button>
                    )}
                  </div>
                ));
              })()}
              <button
                onClick={handleAddMore}
                className="text-base text-charcoal/60 active:text-charcoal transition-colors py-3 touch-manipulation min-h-[44px] font-medium"
              >
                + add more
              </button>
            </div>
          )}

          {question.type === 'textarea' && (
            <textarea
              value={(answers[question.id as keyof UserAnswers] as string) || ''}
              onChange={(e) => handleTextChange(e.target.value)}
              placeholder={question.placeholder}
              rows={4}
              className="w-full px-5 py-4 rounded-lg border border-gray-border bg-beige-warm/30 text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:border-accent-terracotta focus:bg-beige-medium/50 transition-colors resize-none text-base touch-manipulation min-h-[140px]"
              autoFocus
              autoComplete="off"
            />
          )}

          {question.type === 'radio' && (
            <div className="space-y-3">
              {question.options?.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleTextChange(option)}
                  className={`w-full p-5 rounded-lg border text-left transition-all duration-200 touch-manipulation min-h-[64px] flex items-center ${
                    answers[question.id as keyof UserAnswers] === option
                      ? 'border-charcoal bg-beige-warm/40'
                      : 'border-gray-border bg-beige-warm/30 active:border-accent-terracotta active:bg-beige-medium/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      answers[question.id as keyof UserAnswers] === option
                        ? 'border-charcoal'
                        : 'border-gray-border'
                    }`}>
                      {answers[question.id as keyof UserAnswers] === option && (
                        <div className="w-2 h-2 rounded-full bg-charcoal" />
                      )}
                    </div>
                    <span className="text-charcoal">{option}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Actions - Fixed at bottom on mobile */}
        <div className="sticky bottom-0 bg-beige-light pt-4 pb-6 -mx-5 sm:-mx-6 px-5 sm:px-6 mobile-safe-bottom border-t border-gray-border/30 mt-auto">
          {question.required ? (
            <button
              onClick={handleNext}
              disabled={!canProceed()}
              className={`w-full py-4 px-6 rounded-lg font-medium transition-all duration-200 touch-manipulation min-h-[52px] text-base ${
                canProceed()
                  ? 'bg-charcoal text-beige-light active:bg-soft-black active:scale-[0.98] shadow-[0_2px_8px_rgba(58,53,46,0.12)]'
                  : 'bg-beige-dark/30 text-charcoal/40 cursor-not-allowed'
              }`}
            >
              {currentQuestion === questions.length - 1 ? 'generate my stash' : 'next'}
            </button>
          ) : (
            <div className="flex gap-3">
              <button
                onClick={handleSkip}
                className="px-6 py-4 text-charcoal/60 active:text-charcoal transition-colors text-base touch-manipulation min-h-[52px]"
              >
                skip (it's fine) →
              </button>
              <button
                onClick={handleNext}
                disabled={!canProceed()}
                className={`flex-1 py-4 px-6 rounded-lg font-medium transition-all duration-200 touch-manipulation min-h-[52px] text-base ${
                  canProceed()
                    ? 'bg-charcoal text-beige-light active:bg-soft-black active:scale-[0.98] shadow-[0_2px_8px_rgba(58,53,46,0.12)]'
                    : 'bg-beige-dark/30 text-charcoal/40 cursor-not-allowed'
                }`}
              >
                {currentQuestion === questions.length - 1 ? 'generate my stash' : 'next'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

