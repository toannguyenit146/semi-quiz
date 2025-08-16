"use client";

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CustomQuizGame } from '@/components/quiz-game-custom';
import type { Question } from '@/lib/questions';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

// Dữ liệu quiz mặc định
const defaultQuizData: { [key: string]: { questions: Question[], background: string, title: string } } = {
  'chu-de-1': {
    title: "Tư tưởng Hồ Chí Minh",
    questions: [
      {
        question: "Tư tưởng cốt lõi của Chủ tịch Hồ Chí Minh là gì?",
        options: ["Độc lập dân tộc gắn liền với chủ nghĩa xã hội", "Công nghiệp hóa, hiện đại hóa", "Kinh tế thị trường định hướng xã hội chủ nghĩa", "Hội nhập quốc tế"],
        correctAnswer: "Độc lập dân tộc gắn liền với chủ nghĩa xã hội",
        timeLimit: 20
      },
    ],
    background: "https://placehold.co/1920x1080.png"
  },
  'chu-de-2': {
    title: "Lịch sử Đảng",
    questions: [
        {
            question: "Đại hội Đảng Cộng sản Việt Nam lần thứ nhất diễn ra vào năm nào?",
            options: ["1930", "1935", "1945", "1951"],
            correctAnswer: "1935",
            timeLimit: 20
        },
    ],
    background: "https://placehold.co/1920x1080.png"
  }
};


export default function QuizGdctPage() {
    const searchParams = useSearchParams();
    const topicId = searchParams.get('topic');
    const [questions, setQuestions] = useState<Question[] | null>(null);
    const [background, setBackground] = useState<string | null>(null);
    const [logo, setLogo] = useState<string | null>(null);
    const [title, setTitle] = useState("Kiến thức GDCT");
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setIsLoading(true);
        if (topicId) {
            // Lấy dữ liệu đã lưu trong localStorage nếu có
            const savedData = localStorage.getItem(`quiz-gdct-${topicId}`);
            if (savedData) {
                const { questions: savedQuestions, background: savedBackground, logo: savedLogo } = JSON.parse(savedData);
                setQuestions(savedQuestions);
                setBackground(savedBackground);
                setLogo(savedLogo);
                setTitle(defaultQuizData[topicId]?.title || "Kiến thức GDCT");
            } else {
                // Dùng dữ liệu mặc định nếu không có
                const defaultData = defaultQuizData[topicId];
                if (defaultData) {
                    setQuestions(defaultData.questions);
                    setBackground(defaultData.background);
                    setTitle(defaultData.title);
                }
            }
        }
        setIsLoading(false);
    }, [topicId]);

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
