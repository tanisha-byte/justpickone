export interface UserAnswers {
  name: string;
  foodLikes: string[];
  foodNos: string[];
  watchLikes: string[];
  watchNos: string[];
  doLikes: string[];
  drinkOrder: string;
  indecisiveStyle: string;
  anythingElse: string;
  noteForPicker: string;
}

export type Page = 'landing' | 'questions' | 'card';

