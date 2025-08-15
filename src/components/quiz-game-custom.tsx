"use client";

import { useState, useEffect, useCallback } from "react";
import type { Question } from "@/lib/questions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, Award, ArrowLeft, RefreshCw, Clock } from "lucide-react";
import Link from 'next/link';

const DEFAULT_TIME_LIMIT = 20; // Default 20 seconds per question

interface CustomQuizGameProps {
    initialQuestions: Question[];
    title: string;
    initialBackground: string;
    initialLogo: string | null;
}

export function CustomQuizGame({ initialQuestions, title, initialBackground, initialLogo }: CustomQuizGameProps) {
    const [questions] = useState(initialQuestions);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(questions[0]?.timeLimit || DEFAULT_TIME_LIMIT);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [quizFinished, setQuizFinished] = useState(false);

    const timeLimit = questions[currentQuestionIndex]?.timeLimit || DEFAULT_TIME_LIMIT;

    const handleNextQuestion = useCallback(() => {
        setIsAnswered(false);
        setSelectedAnswer(null);
        if (currentQuestionIndex < questions.length - 1) {
            const nextIndex = currentQuestionIndex + 1;
            setCurrentQuestionIndex(nextIndex);
            setTimeLeft(questions[nextIndex]?.timeLimit || DEFAULT_TIME_LIMIT);
        } else {
            setQuizFinished(true);
        }
    }, [currentQuestionIndex, questions]);
    
    useEffect(() => {
        if (quizFinished || isAnswered) return;

        if (timeLeft === 0) {
            setIsAnswered(true);
            setTimeout(handleNextQuestion, 2000);
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft(prev => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft, isAnswered, quizFinished, handleNextQuestion]);
    
    const handleAnswerClick = (answer: string) => {
        if (isAnswered) return;

        setIsAnswered(true);
        setSelectedAnswer(answer);

        if (answer === questions[currentQuestionIndex].correctAnswer) {
            setScore(prev => prev + 1);
        }

        setTimeout(handleNextQuestion, 2000);
    };

    const getButtonClass = (option: string) => {
        const baseClass = "justify-start text-left h-auto py-3 transition-all duration-300 transform whitespace-normal";
        if (!isAnswered) {
            return `${baseClass} bg-card/80 backdrop-blur-sm hover:scale-105 hover:bg-card/100`;
        }
        const isCorrectAnswer = option === questions[currentQuestionIndex].correctAnswer;
        const isSelected = option === selectedAnswer;

        if (isSelected) {
            if (isCorrectAnswer) {
                // Selected and correct
                 return `${baseClass} scale-105 bg-green-500/90 text-white border-green-600 ring-4 ring-green-300`;
            } else {
                // Selected and incorrect
                return `${baseClass} scale-105 bg-red-500/80 text-white border-red-600 ring-4 ring-red-400`;
            }
        } else {
             if (isCorrectAnswer) {
                // Not selected, but is the correct answer
                return `${baseClass} scale-105 bg-green-500/90 text-white border-green-600 ring-4 ring-green-300`;
            }
        }
        
        return `${baseClass} disabled:opacity-50 bg-card/80 backdrop-blur-sm`;
    };
    
    const restartQuiz = () => {
        setCurrentQuestionIndex(0);
        setScore(0);
        setTimeLeft(questions[0]?.timeLimit || DEFAULT_TIME_LIMIT);
        setSelectedAnswer(null);
        setIsAnswered(false);
        setQuizFinished(false);
    }
    
    if (quizFinished) {
        return (
            <main 
                className="flex min-h-screen flex-col items-center justify-center p-4 bg-cover bg-center"
                style={{backgroundImage: `url(${initialBackground})`}}
            >
                <div className="absolute inset-0 bg-background/50 backdrop-blur-sm"></div>
                <Card className="w-full max-w-md text-center animate-in fade-in zoom-in-95 z-10 bg-card/80">
                    <CardHeader>
                        <Award className="h-16 w-16 mx-auto text-accent"/>
                        <CardTitle className="font-headline text-3xl mt-4">Hoàn thành!</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-lg font-body">
                            Điểm số của bạn:
                            <span className="font-bold text-2xl text-primary ml-2">{score} / {questions.length}</span>
                        </p>
                        <div className="flex gap-4 justify-center">
                            <Button onClick={restartQuiz}>
                                <RefreshCw className="mr-2 h-4 w-4" />
                                Chơi lại
                            </Button>
                            <Link href="/" passHref>
                                <Button variant="outline">
                                    <ArrowLeft className="mr-2 h-4 w-4" />
                                    Về trang chủ
                                </Button>
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </main>
        );
    }

    const currentQuestion = questions[currentQuestionIndex];

    return (
        <main 
            className="flex min-h-screen flex-col items-center justify-center p-4 bg-cover bg-center transition-all duration-500"
            style={{backgroundImage: `url(${initialBackground})`}}
        >
            <div className="absolute inset-0 bg-black/40"></div>
            
            {initialLogo && (
                <div className="absolute top-4 right-4 z-20">
                    <img src={initialLogo} alt="Custom Logo" className="h-24 w-24 object-contain rounded-md shadow-lg" />
                </div>
            )}

            <div className="w-full max-w-3xl z-10">
                <div className="mb-4 flex justify-between items-center text-white">
                    <div className="flex gap-2">
                         <Link href="/" passHref>
                            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 hover:text-white">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Thoát
                            </Button>
                        </Link>
                    </div>
                    <p className="font-bold text-lg">{title}</p>
                    <p className="font-mono text-lg font-bold w-24 text-right">
                        Điểm: {score}
                    </p>
                </div>
                <Card className="animate-in fade-in bg-card/80 backdrop-blur-sm border-white/20">
                    <CardHeader className="relative">
                        <div className="absolute top-4 right-4 flex items-center gap-2 text-primary font-bold font-mono text-lg bg-card/80 px-3 py-1 rounded-full">
                            <Clock className="h-5 w-5"/>
                            <span>{timeLeft}</span>
                        </div>
                        <CardTitle className="font-headline text-2xl leading-snug pr-20">
                            <span className="text-muted-foreground mr-2">{currentQuestionIndex + 1}.</span>
                            {currentQuestion.question}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {currentQuestion.options.map((option, index) => (
                            <Button
                                key={index}
                                variant="outline"
                                className={getButtonClass(option)}
                                onClick={() => handleAnswerClick(option)}
                                disabled={isAnswered}
                            >
                                <div className="flex items-center w-full">
                                    <span className="mr-4 text-primary font-bold">{String.fromCharCode(65 + index)}</span>
                                    <span className="flex-1 font-body text-base text-left">{option}</span>
                                    {isAnswered && (
                                        <>
                                            {option === questions[currentQuestionIndex].correctAnswer && <CheckCircle className="ml-2 h-5 w-5 text-white"/>}
                                            {option === selectedAnswer && option !== questions[currentQuestionIndex].correctAnswer && <XCircle className="ml-2 h-5 w-5 text-white"/>}
                                        </>
                                    )}
                                </div>
                            </Button>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </main>
    );
}
