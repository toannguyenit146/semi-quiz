"use client";

import { useSearchParams } from 'next/navigation';
import { useEffect, useState, useRef, ChangeEvent } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose, DialogTrigger } from "@/components/ui/dialog";
import { ArrowLeft, Save, Trash2, PlusCircle, Upload, Image as ImageIcon, Clock, Sparkles, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { Question } from '@/lib/questions';
import { generateQuestionsFromDocuments, GenerateQuestionsFromDocumentsInput } from '@/ai/flows/generate-questions';


// Dữ liệu mặc định, bạn có thể mở rộng thêm
const defaultQuizData: { [key: string]: { [key: string]: { questions: Question[], background: string, title: string } } } = {
  gdct: {
    'chu-de-1': {
        title: "Tư tưởng Hồ Chí Minh",
        questions: [{ question: "Tư tưởng cốt lõi của Chủ tịch Hồ Chí Minh là gì?", options: ["Độc lập dân tộc gắn liền với chủ nghĩa xã hội", "Công nghiệp hóa, hiện đại hóa", "Kinh tế thị trường định hướng xã hội chủ nghĩa", "Hội nhập quốc tế"], correctAnswer: "Độc lập dân tộc gắn liền với chủ nghĩa xã hội", timeLimit: 20 }],
        background: "https://placehold.co/1920x1080.png"
    },
    'chu-de-2': {
        title: "Lịch sử Đảng",
        questions: [{ question: "Đại hội Đảng Cộng sản Việt Nam lần thứ nhất diễn ra vào năm nào?", options: ["1930", "1935", "1945", "1951"], correctAnswer: "1935", timeLimit: 20 }],
        background: "https://placehold.co/1920x1080.png"
    }
  },
  phapluat: {
    'hien-phap': {
        title: "Hiến pháp",
        questions: [{ question: "Theo Hiến pháp 2013, cơ quan nào có quyền giám sát tối cao đối với toàn bộ hoạt động của Nhà nước?", options: ["Chính phủ", "Tòa án nhân dân tối cao", "Viện kiểm sát nhân dân tối cao", "Quốc hội"], correctAnswer: "Quốc hội", timeLimit: 20 }],
        background: "https://placehold.co/1920x1080.png"
    },
    'luat-hinh-su': {
        title: "Luật Hình sự",
        questions: [{ question: "Người đủ bao nhiêu tuổi trở lên thì phải chịu trách nhiệm hình sự về mọi tội phạm?", options: ["14 tuổi", "16 tuổi", "18 tuổi", "20 tuổi"], correctAnswer: "16 tuổi", timeLimit: 20 }],
        background: "https://placehold.co/1920x1080.png"
    }
  },
  thuongtruc: {
    'chu-de-mau': {
        title: "Chủ đề mẫu",
        questions: [{ question: "Đây là câu hỏi mẫu", options: ["A", "B", "C", "D"], correctAnswer: "A", timeLimit: 20 }],
        background: "https://placehold.co/1920x1080.png"
    }
  }
};

function AiQuestionGenerator({ onQuestionsGenerated }: { onQuestionsGenerated: (newQuestions: Question[]) => void }) {
    const [documentContent, setDocumentContent] = useState('');
    const [numberOfQuestions, setNumberOfQuestions] = useState(5);
    const [isLoading, setIsLoading] = useState(false);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { toast } = useToast();

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const text = e.target?.result;
                if (typeof text === 'string') {
                    setDocumentContent(text);
                }
            };
            reader.readAsText(file);
        }
    };

    const handleGenerate = async () => {
        if (!documentContent.trim() || documentContent.length < 100) {
             toast({
                title: "Lỗi",
                description: "Nội dung tài liệu phải có ít nhất 100 ký tự.",
                variant: "destructive"
            });
            return;
        }

        setIsLoading(true);
        try {
            const input: GenerateQuestionsFromDocumentsInput = {
                documentContent,
                numberOfQuestions,
            };
            const result = await generateQuestionsFromDocuments(input);
            if (result && result.questions && result.questions.length > 0) {
                onQuestionsGenerated(result.questions as Question[]);
                 toast({
                    title: "Thành công!",
                    description: `Đã tạo thành công ${result.questions.length} câu hỏi.`,
                });
                setIsDialogOpen(false);
            } else {
                 toast({
                    title: "Không thành công",
                    description: "AI không thể tạo câu hỏi từ tài liệu này. Vui lòng thử lại với nội dung khác.",
                    variant: "destructive"
                });
            }
        } catch (error) {
            console.error(error);
             toast({
                title: "Lỗi",
                description: "Đã xảy ra lỗi khi tạo câu hỏi. Vui lòng thử lại.",
                variant: "destructive"
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
                <Button variant="outline">
                    <Sparkles className="mr-2 h-4 w-4" />
                    Thêm bằng AI
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Thêm câu hỏi bằng AI</DialogTitle>
                    <DialogDescription>
                        Tải lên tệp văn bản (.txt, .md) hoặc dán nội dung để AI tạo câu hỏi.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="ai-doc-content">Nội dung tài liệu</Label>
                        <Textarea 
                            id="ai-doc-content"
                            value={documentContent}
                            onChange={(e) => setDocumentContent(e.target.value)}
                            placeholder="Dán nội dung vào đây hoặc tải tệp lên."
                            rows={10}
                        />
                         <Button type="button" variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
                            <Upload className="mr-2 h-4 w-4" />
                            Tải tệp lên (.txt, .md)
                        </Button>
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            className="hidden"
                            accept=".txt,.md,.text"
                        />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="ai-num-questions">Số lượng câu hỏi (1-10)</Label>
                        <Input 
                            id="ai-num-questions"
                            type="number"
                            value={numberOfQuestions}
                            onChange={(e) => setNumberOfQuestions(parseInt(e.target.value, 10))}
                            min={1}
                            max={10}
                        />
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="secondary" disabled={isLoading}>Hủy</Button>
                    </DialogClose>
                    <Button type="button" onClick={handleGenerate} disabled={isLoading}>
                         {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                        {isLoading ? "Đang tạo..." : "Tạo"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

export default function EditQuizPage() {
    const searchParams = useSearchParams();
    const category = searchParams.get('category');
    const topicId = searchParams.get('topic');
    const { toast } = useToast();

    const [questions, setQuestions] = useState<Question[]>([]);
    const [background, setBackground] = useState('');
    const [logo, setLogo] = useState<string | null>(null);
    const [title, setTitle] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    const backgroundInputRef = useRef<HTMLInputElement>(null);
    const logoInputRef = useRef<HTMLInputElement>(null);
    
    useEffect(() => {
        if (category && topicId) {
            setIsLoading(true);
            // Simulate loading from a source
            const storageKey = `quiz-${category}-${topicId}`;
            const savedData = localStorage.getItem(storageKey);
            if (savedData) {
                const { questions, background, logo } = JSON.parse(savedData);
                setQuestions(questions);
                setBackground(background);
                setLogo(logo);
            } else {
                // Load default data if available
                const defaultData = defaultQuizData[category]?.[topicId];
                if (defaultData) {
                    setQuestions(defaultData.questions);
                    setBackground(defaultData.background);
                }
            }
             const savedTopics = localStorage.getItem(`${category}-topics`);
             if (savedTopics) {
                const topics = JSON.parse(savedTopics);
                const currentTopic = topics.find((t: any) => t.id === topicId);
                setTitle(currentTopic?.title || defaultQuizData[category]?.[topicId]?.title || "Chủ đề không xác định");
             } else {
                setTitle(defaultQuizData[category]?.[topicId]?.title || "Chủ đề không xác định");
             }
            setIsLoading(false);
        }
    }, [category, topicId]);

    const handleQuestionChange = (index: number, field: keyof Question, value: string | string[] | number) => {
        const newQuestions = [...questions];
        (newQuestions[index] as any)[field] = value;
        setQuestions(newQuestions);
    };
    
    const handleOptionChange = (qIndex: number, oIndex: number, value: string) => {
        const newQuestions = [...questions];
        newQuestions[qIndex].options[oIndex] = value;
        setQuestions(newQuestions);
    };

    const addQuestion = () => {
        setQuestions([...questions, { question: '', options: ['', '', '', ''], correctAnswer: '', timeLimit: 20 }]);
    };
    
    const removeQuestion = (index: number) => {
        const newQuestions = questions.filter((_, i) => i !== index);
        setQuestions(newQuestions);
    };

    const handleFileUpload = (event: ChangeEvent<HTMLInputElement>, setter: (url: string) => void) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                setter(e.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    };
    
    const saveChanges = () => {
        if (category && topicId) {
            const storageKey = `quiz-${category}-${topicId}`;
            const dataToSave = { questions, background, logo };
            localStorage.setItem(storageKey, JSON.stringify(dataToSave));
            toast({
                title: "Đã lưu!",
                description: "Các thay đổi của bạn đã được lưu thành công.",
            });
        }
    };

    const handleAiQuestionsGenerated = (newQuestions: Question[]) => {
        setQuestions(prevQuestions => [...prevQuestions, ...newQuestions]);
    };

    if (isLoading) {
        return <div className="flex min-h-screen items-center justify-center">Đang tải...</div>;
    }

    if (!category || !topicId) {
        return <div className="flex min-h-screen items-center justify-center">Không tìm thấy chủ đề.</div>;
    }

    return (
        <main className="flex min-h-screen flex-col items-center p-4 md:p-12 bg-background">
            <div className="w-full max-w-4xl">
                <Link href={`/topics/${category}`} className="mb-8 inline-block">
                    <Button variant="ghost">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Quay lại danh sách chủ đề
                    </Button>
                </Link>
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-3xl">Điều chỉnh Quiz: {title}</CardTitle>
                        <CardDescription>Chỉnh sửa câu hỏi, đáp án, hình nền và logo cho chủ đề này.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8">
                        {/* Settings for Background and Logo */}
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label>Hình nền</Label>
                                <div className="flex items-center gap-4">
                                    <Input value={background} onChange={(e) => setBackground(e.target.value)} placeholder="Dán URL hình ảnh..."/>
                                    <Button variant="outline" onClick={() => backgroundInputRef.current?.click()}>
                                        <ImageIcon className="mr-2 h-4 w-4"/> Tải lên
                                    </Button>
                                    <input type="file" ref={backgroundInputRef} className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, setBackground)}/>
                                </div>
                                {background && <img src={background} alt="Background preview" className="mt-2 rounded-md aspect-video w-full object-cover" />}
                            </div>
                            <div className="space-y-2">
                                <Label>Logo (160x160px)</Label>
                                <div className="flex items-center gap-4">
                                     <Input value={logo || ''} onChange={(e) => setLogo(e.target.value)} placeholder="Dán URL logo..."/>
                                    <Button variant="outline" onClick={() => logoInputRef.current?.click()}>
                                        <Upload className="mr-2 h-4 w-4"/> Tải lên
                                    </Button>
                                    <input type="file" ref={logoInputRef} className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, (url) => setLogo(url))}/>
                                </div>
                                {logo && <img src={logo} alt="Logo preview" className="mt-2 rounded-md h-40 w-40 object-contain bg-muted p-2" />}
                            </div>
                        </div>

                        {/* Question List */}
                        <div className="space-y-6">
                             <div className="flex justify-between items-center">
                                <Label className="text-xl font-headline">Danh sách câu hỏi</Label>
                                <div className="flex gap-2">
                                    <Button variant="outline" onClick={addQuestion}>
                                        <PlusCircle className="mr-2 h-4 w-4"/> Thêm câu hỏi
                                    </Button>
                                    <AiQuestionGenerator onQuestionsGenerated={handleAiQuestionsGenerated} />
                                </div>
                            </div>
                            {questions.map((q, qIndex) => (
                                <Card key={qIndex} className="p-4 bg-muted/50">
                                    <div className="flex justify-between items-center mb-4">
                                        <Label className="font-bold">Câu hỏi {qIndex + 1}</Label>
                                        <Button variant="ghost" size="icon" onClick={() => removeQuestion(qIndex)}>
                                            <Trash2 className="h-4 w-4 text-destructive"/>
                                        </Button>
                                    </div>
                                    <div className="space-y-4">
                                        <Textarea 
                                            placeholder="Nội dung câu hỏi"
                                            value={q.question}
                                            onChange={e => handleQuestionChange(qIndex, 'question', e.target.value)}
                                            rows={2}
                                        />
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {q.options.map((opt, oIndex) => (
                                                <Input 
                                                    key={oIndex}
                                                    placeholder={`Đáp án ${oIndex + 1}`}
                                                    value={opt}
                                                    onChange={e => handleOptionChange(qIndex, oIndex, e.target.value)}
                                                />
                                            ))}
                                        </div>
                                         <div className="space-y-2">
                                            <Label className="mb-2 block">Thời gian trả lời (giây)</Label>
                                             <div className="flex items-center gap-2">
                                                <Clock className="h-4 w-4 text-muted-foreground" />
                                                <Input 
                                                    type="number"
                                                    placeholder="Mặc định: 20s"
                                                    value={q.timeLimit || 20}
                                                    onChange={e => handleQuestionChange(qIndex, 'timeLimit', parseInt(e.target.value, 10) || 20)}
                                                    className="w-32"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <Label className="mb-2 block">Đáp án đúng</Label>
                                            <RadioGroup
                                                value={q.correctAnswer}
                                                onValueChange={value => handleQuestionChange(qIndex, 'correctAnswer', value)}
                                                className="flex flex-col md:flex-row gap-4"
                                            >
                                                {q.options.map((option, oIndex) => (
                                                    <div key={oIndex} className="flex items-center space-x-2">
                                                        <RadioGroupItem value={option} id={`q${qIndex}-o${oIndex}`} disabled={!option.trim()}/>
                                                        <Label htmlFor={`q${qIndex}-o${oIndex}`} className="flex-1">Đáp án {oIndex + 1}</Label>
                                                    </div>
                                                ))}
                                            </RadioGroup>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>

                    </CardContent>
                    <CardFooter>
                        <Button onClick={saveChanges} className="w-full">
                            <Save className="mr-2 h-4 w-4" />
                            Lưu thay đổi
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </main>
    );
}

    