"use client";

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CustomQuizGame } from '@/components/quiz-game-custom';
import type { Question } from '@/lib/questions';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

const defaultQuizData: { [key: string]: { questions: Question[], background: string, title: string } } = {
  'hien-phap': {
    title: "Hiến pháp",
    questions: [
        {
            question: "Theo Hiến pháp 2013, cơ quan nào có quyền giám sát tối cao đối với toàn bộ hoạt động của Nhà nước?",
            options: ["Chính phủ", "Tòa án nhân dân tối cao", "Viện kiểm sát nhân dân tối cao", "Quốc hội"],
            correctAnswer: "Quốc hội",
            timeLimit: 20
        },
    ],
    background: "https://placehold.co/1920x1080.png"
  },
  'luat-hinh-su': {
    title: "Luật Hình sự",
    questions: [
        {
            question: "Người đủ bao nhiêu tuổi trở lên thì phải chịu trách nhiệm hình sự về mọi tội phạm?",
            options: ["14 tuổi", "16 tuổi", "18 tuổi", "20 tuổi"],
            correctAnswer: "16 tuổi",
            timeLimit: 20
        },
    ],
    background: "https://placehold.co/1920x1080.png"
  }
};


export default function QuizPhapLuatPage() {
    const searchParams = useSearchParams();
    const topicId = searchParams.get('topic');
    const [questions, setQuestions] = useState<Question[] | null>(null);
    const [background, setBackground] = useState<string | null>(null);
    const [logo, setLogo] = useState<string | null>(null);
    const [title, setTitle] = useState("Kiến thức Pháp luật");
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setIsLoading(true);
        if (topicId) {
            const savedData = localStorage.getItem(`quiz-phapluat-${topicId}`);
            if (savedData) {
                const { questions: savedQuestions, background: savedBackground, logo: savedLogo } = JSON.parse(savedData);
                setQuestions(savedQuestions);
                setBackground(savedBackground);
                setLogo(savedLogo);
                setTitle(defaultQuizData[topicId]?.title || "Kiến thức Pháp luật");
            } else {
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
