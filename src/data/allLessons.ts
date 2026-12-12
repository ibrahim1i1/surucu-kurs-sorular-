import type { Question } from '../types';
import { lesson1 } from './lesson1';
// استورد باقي الدروس هنا حتى lesson7

// نربط رقم الدرس بمصفوفة أسئلته
export const allLessons: Record<number, Question[]> = {
  1: lesson1,
  2: [],
  3: [], // تضع lesson3 عندما تجهزه
  4: [],
  5: [],
  6: [],
  7: [],
};