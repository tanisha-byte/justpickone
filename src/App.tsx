import { useState, useEffect } from 'react';
import { Page, UserAnswers } from './types';
import LandingPage from './LandingPage';
import QuestionFlow from './QuestionFlow';
import CardPreview from './CardPreview';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [answers, setAnswers] = useState<UserAnswers | null>(null);

  useEffect(() => {
    // Check if there's saved progress
    const saved = localStorage.getItem('justpickone_answers');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // If they have a name, they might have been in the middle of questions
        if (parsed.name) {
          // Don't auto-resume, let them start fresh or continue from landing
        }
      } catch (e) {
        // Ignore
      }
    }
  }, []);

  const handleStart = () => {
    setCurrentPage('questions');
  };

  const handleQuestionsBack = () => {
    setCurrentPage('landing');
  };

  const handleQuestionsComplete = (completedAnswers: UserAnswers) => {
    setAnswers(completedAnswers);
    setCurrentPage('card');
  };

  const handleEdit = () => {
    setCurrentPage('questions');
  };

  const handleMakeAnother = () => {
    setAnswers(null);
    setCurrentPage('landing');
  };

  return (
    <div className="min-h-screen overflow-x-hidden">
      {currentPage === 'landing' && <LandingPage onStart={handleStart} />}
      {currentPage === 'questions' && (
        <QuestionFlow
          onComplete={handleQuestionsComplete}
          onBack={handleQuestionsBack}
        />
      )}
      {currentPage === 'card' && answers && (
        <CardPreview
          answers={answers}
          onEdit={handleEdit}
          onMakeAnother={handleMakeAnother}
        />
      )}
    </div>
  );
}

export default App;

