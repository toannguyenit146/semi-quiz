"use client";

import { CustomQuizGame } from '@/components/quiz-game-custom';
import type { Question } from '@/lib/questions';

// Bạn có thể tùy chỉnh các câu hỏi và câu trả lời tại đây
const phapLuatQuestions: Question[] = [
  {
    question: "Theo Hiến pháp 2013, cơ quan nào có quyền giám sát tối cao đối với toàn bộ hoạt động của Nhà nước?",
    options: ["Chính phủ", "Tòa án nhân dân tối cao", "Viện kiểm sát nhân dân tối cao", "Quốc hội"],
    correctAnswer: "Quốc hội",
  },
  {
    question: "Người đủ bao nhiêu tuổi trở lên thì phải chịu trách nhiệm hình sự về mọi tội phạm?",
    options: ["14 tuổi", "16 tuổi", "18 tuổi", "20 tuổi"],
    correctAnswer: "16 tuổi",
  },
  // Thêm các câu hỏi khác tại đây
];

// Bạn có thể thay đổi hình nền mặc định bằng cách cung cấp một URL hình ảnh mới.
// Ví dụ: Nếu câu hỏi về Hải quân, bạn có thể dùng ảnh tàu chiến.
const defaultBackground = "https://placehold.co/1920x1080.png";

export default function QuizPhapLuatPage() {
    return <CustomQuizGame initialQuestions={phapLuatQuestions} title="Kiến thức Pháp luật" initialBackground={defaultBackground} />;
}
