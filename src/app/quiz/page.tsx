"use client";

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CustomQuizGame } from '@/components/quiz-game-custom';
import { sampleQuestions, Question } from '@/lib/questions';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

// Dữ liệu mặc định nếu không có gì trong localStorage
const defaultQuizData: { [key: string]: { questions: Question[], background: string, title: string, logo: string | null } } = {
  'chu-de-mau': {
    title: "Chủ đề mẫu",
    questions: sampleQuestions,
    background: "https://placehold.co/1920x1080.png",
    logo: null
  }
};

export default function QuizPage() {
    const searchParams = useSearchParams();
    const category = searchParams.get('category');
    const topicId = searchParams.get('topic');

    const [questions, setQuestions] = useState<Question[] | null>(null);
    const [background, setBackground] = useState<string | null>(null);
    const [logo, setLogo] = useState<string | null>(null);
    const [title, setTitle] = useState("Kiến thức thường trực");
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setIsLoading(true);
        if (category && topicId) {
            // Lấy dữ liệu đã lưu trong localStorage nếu có
            const savedData = localStorage.getItem(`quiz-${category}-${topicId}`);
            if (savedData) {
                const { questions: savedQuestions, background: savedBackground, logo: savedLogo } = JSON.parse(savedData);
                setQuestions(savedQuestions);
                setBackground(savedBackground);
                setLogo(savedLogo);
                
                // Lấy title từ localStorage của topics
                 const savedTopics = localStorage.getItem(`${category}-topics`);
                 if (savedTopics) {
                    const topics = JSON.parse(savedTopics);
                    const currentTopic = topics.find((t: any) => t.id === topicId);
                    if (currentTopic) {
                        setTitle(currentTopic.title);
                    }
                 }

            } else {
                // Dùng dữ liệu mặc định nếu không có
                const defaultData = defaultQuizData[topicId];
                if (defaultData) {
                    setQuestions(defaultData.questions);
                    setBackground(defaultData.background);
                    setTitle(defaultData.title);
                    setLogo(defaultData.logo);
                }
            }
        }
        setIsLoading(false);
    }, [category, topicId]);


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
