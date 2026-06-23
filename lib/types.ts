export type FaqCategory = 'General' | 'Accounts' | 'Tracking' | 'Coaches' | 'Privacy' | 'Technical';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: FaqCategory;
}

export interface ApiResponse<T = undefined> {
  success: boolean;
  message: string;
  data?: T;
}
