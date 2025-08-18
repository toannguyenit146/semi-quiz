"use client";

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CustomQuizGame } from '@/components/quiz-game-custom';
import { Question } from '@/lib/questions';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

// Dữ liệu quiz mặc định cho tất cả các danh mục
const defaultQuizData: { [category: string]: { [topicId: string]: { questions: Question[], background: string, title: string, logo?: string | null } } } = {
  thuongtruc: {
    'chu-de-mau': {
      title: "Chủ đề mẫu",
      questions: [
        { question: "Cơ quan nào có quyền lập hiến và lập pháp ở Việt Nam?", options: ["Chính phủ", "Quốc hội", "Tòa án Nhân dân Tối cao", "Chủ tịch nước"], correctAnswer: "Quốc hội" },
        { question: "Nhiệm kỳ của Quốc hội Việt Nam là bao nhiêu năm?", options: ["4 năm", "5 năm", "6 năm", "7 năm"], correctAnswer: "5 năm" },
      ],
      background: "https://placehold.co/1920x1080.png",
      logo: null
    }
  },
  gdct: {
    'chu-de-1': {
      title: "Tư tưởng Hồ Chí Minh",
      questions: [
        { question: "Tư tưởng cốt lõi của Chủ tịch Hồ Chí Minh là gì?", options: ["Độc lập dân tộc gắn liền với chủ nghĩa xã hội", "Công nghiệp hóa, hiện đại hóa", "Kinh tế thị trường định hướng xã hội chủ nghĩa", "Hội nhập quốc tế"], correctAnswer: "Độc lập dân tộc gắn liền với chủ nghĩa xã hội", timeLimit: 20 },
      ],
      background: "https://placehold.co/1920x1080.png"
    },
    'chu-de-2': {
      title: "Lịch sử Đảng",
      questions: [
        { question: "Đại hội Đảng Cộng sản Việt Nam lần thứ nhất diễn ra vào năm nào?", options: ["1930", "1935", "1945", "1951"], correctAnswer: "1935", timeLimit: 20 },
      ],
      background: "https://placehold.co/1920x1080.png"
    }
  },
  phapluat: {
    'hien-phap': {
      title: "Hiến pháp",
      questions: [
        { question: "Theo Hiến pháp 2013, cơ quan nào có quyền giám sát tối cao đối với toàn bộ hoạt động của Nhà nước?", options: ["Chính phủ", "Tòa án nhân dân tối cao", "Viện kiểm sát nhân dân tối cao", "Quốc hội"], correctAnswer: "Quốc hội", timeLimit: 20 },
      ],
      background: "https://placehold.co/1920x1080.png"
    },
    'luat-hinh-su': {
      title: "Luật Hình sự",
      questions: [
        { question: "Người đủ bao nhiêu tuổi trở lên thì phải chịu trách nhiệm hình sự về mọi tội phạm?", options: ["14 tuổi", "16 tuổi", "18 tuổi", "20 tuổi"], correctAnswer: "16 tuổi", timeLimit: 20 },
      ],
      background: "https://placehold.co/1920x1080.png"
    }
  }
};


export default function QuizPage() {
    const searchParams = useSearchParams();
    const category = searchParams.get('category');
    const topicId = searchParams.get('topic');
    const isCustom = searchParams.get('custom') === 'true';

    const [questions, setQuestions] = useState<Question[] | null>(null);
    const [background, setBackground] = useState<string | null>(null);
    const [logo, setLogo] = useState<string | null>(null);
    const [title, setTitle] = useState("Quiz");
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setIsLoading(true);
        if (isCustom) {
            const customQuizData = sessionStorage.getItem('customQuiz');
            if (customQuizData) {
                const parsedQuestions = JSON.parse(customQuizData);
                setQuestions(parsedQuestions);
                setTitle("Bài quiz do AI tạo");
                setBackground("https://placehold.co/1920x1080.png"); 
                setLogo(null);
            }
        } else if (category && topicId) {
            const savedData = localStorage.getItem(`quiz-${category}-${topicId}`);
            let quizTitle = "Quiz";
            
            const savedTopics = localStorage.getItem(`${category}-topics`);
            if (savedTopics) {
                const topics = JSON.parse(savedTopics);
                const currentTopic = topics.find((t: any) => t.id === topicId);
                if (currentTopic) {
                    quizTitle = currentTopic.title;
                }
            }

            if (savedData) {
                const { questions: savedQuestions, background: savedBackground, logo: savedLogo } = JSON.parse(savedData);
                setQuestions(savedQuestions);
                setBackground(savedBackground);
                setLogo(savedLogo);
                setTitle(quizTitle);
            } else {
                const defaultData = defaultQuizData[category]?.[topicId];
                if (defaultData) {
                    setQuestions(defaultData.questions);
                    setBackground(defaultData.background);
                    setTitle(defaultData.title);
                    setLogo(defaultData.logo || null);
                }
            }
        }
        setIsLoading(false);
    }, [category, topicId, isCustom]);


    if (isLoading || !questions || !background) {
         return (
            <main className="flex min-h-screen flex-col items-center justify-center p-4">
                <Card className="w-full max-w-3xl">
                    <CardHeader>
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-10 w-3/4 mt-4" />
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Skeleton className="h-16 w-full" />
                        <Skeleton className="h-16 w-full" />
                        <Skeleton className="h-16 w-full" />
                        <Skeleton className="h-16 w-full" />
                    </CardContent>
                </Card>
            </main>
        );
    }
    
    return <CustomQuizGame 
        initialQuestions={questions} 
        title={title} 
        initialBackground={background} 
        initialLogo={logo}
    />;
}
