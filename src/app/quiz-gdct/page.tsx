"use client";

import { CustomQuizGame } from '@/components/quiz-game-custom';
import type { Question } from '@/lib/questions';

// Bạn có thể tùy chỉnh các câu hỏi và câu trả lời tại đây
const gdctQuestions: Question[] = [
  {
    question: "Tư tưởng cốt lõi của Chủ tịch Hồ Chí Minh là gì?",
    options: ["Độc lập dân tộc gắn liền với chủ nghĩa xã hội", "Công nghiệp hóa, hiện đại hóa", "Kinh tế thị trường định hướng xã hội chủ nghĩa", "Hội nhập quốc tế"],
    correctAnswer: "Độc lập dân tộc gắn liền với chủ nghĩa xã hội",
  },
  {
    question: "Đại hội Đảng Cộng sản Việt Nam lần thứ nhất diễn ra vào năm nào?",
    options: ["1930", "1935", "1945", "1951"],
    correctAnswer: "1935",
  },
  // Thêm các câu hỏi khác tại đây
];

// Bạn có thể thay đổi hình nền mặc định bằng cách cung cấp một URL hình ảnh mới.
const defaultBackground = "https://placehold.co/1920x1080.png";

export default function QuizGdctPage() {
    return <CustomQuizGame initialQuestions={gdctQuestions} title="Kiến thức GDCT" initialBackground={defaultBackground} />;
}
