export type Question = {
  question: string;
  options: string[];
  correctAnswer: string;
  timeLimit?: number;
};

export const sampleQuestions: Question[] = [
  {
    question: "Cơ quan nào có quyền lập hiến và lập pháp ở Việt Nam?",
    options: ["Chính phủ", "Quốc hội", "Tòa án Nhân dân Tối cao", "Chủ tịch nước"],
    correctAnswer: "Quốc hội",
  },
  {
    question: "Nhiệm kỳ của Quốc hội Việt Nam là bao nhiêu năm?",
    options: ["4 năm", "5 năm", "6 năm", "7 năm"],
    correctAnswer: "5 năm",
  },
  {
    question: "Ai là người đứng đầu Chính phủ nước Cộng hòa xã hội chủ nghĩa Việt Nam?",
    options: ["Chủ tịch Quốc hội", "Tổng Bí thư", "Thủ tướng Chính phủ", "Chủ tịch nước"],
    correctAnswer: "Thủ tướng Chính phủ",
  },
  {
    question: "Độ tuổi tối thiểu để công dân Việt Nam được quyền bầu cử là bao nhiêu?",
    options: ["16 tuổi", "18 tuổi", "20 tuổi", "21 tuổi"],
    correctAnswer: "18 tuổi",
  },
  {
    question: "Quân đội Nhân dân Việt Nam được thành lập vào ngày tháng năm nào?",
    options: ["30/04/1975", "02/09/1945", "22/12/1944", "07/05/1954"],
    correctAnswer: "22/12/1944",
  },
];
