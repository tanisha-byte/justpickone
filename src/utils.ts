import { UserAnswers } from './types';

const STORAGE_KEY = 'justpickone_answers';

export const saveAnswers = (answers: Partial<UserAnswers>) => {
  const existing = getAnswers();
  const updated = { ...existing, ...answers };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

export const getAnswers = (): Partial<UserAnswers> => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : {};
};

export const clearAnswers = () => {
  localStorage.removeItem(STORAGE_KEY);
};

export const downloadImage = (dataUrl: string, filename: string) => {
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

