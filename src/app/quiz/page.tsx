"use client";

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { QuizGame } from '@/components/quiz-game';
import { sampleQuestions, Question } from '@/lib/questions';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

export default function QuizPage() {
    const searchParams = useSearchParams();
    const [questions, setQuestions] = useState<Question[] | null>(null);
    const [quizTitle, setQuizTitle] = useState("Chế độ Luyện tập");
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setIsLoading(true);
        const isCustom = searchParams.get('custom') === 'true';
        if (isCustom) {
            const customQuizData = sessionStorage.getItem('customQuiz');
            if (customQuizData) {
                try {
                    const parsedQuestions = JSON.parse(customQuizData);
                    setQuestions(parsedQuestions);
                    setQuizTitle("Bài kiểm tra do AI tạo");
                } catch (e) {
                    console.error("Failed to parse custom quiz data", e);
                    setQuestions(sampleQuestions);
                    setQuizTitle("Chế độ Luyện tập (Lỗi)");
                }
            } else {
                setQuestions(sampleQuestions);
                setQuizTitle("Chế độ Luyện tập");
            }
        } else {
            setQuestions(sampleQuestions);
            setQuizTitle("Chế độ Luyện tập");
        }
        setIsLoading(false);
    }, [searchParams]);

    if (isLoading || !questions) {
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
    
    return <QuizGame questions={questions} title={quizTitle} />;
}
