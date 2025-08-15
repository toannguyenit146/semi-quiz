"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Play, Settings, PlusCircle, Trash2 } from "lucide-react";

interface Topic {
    id: string;
    title: string;
    description: string;
}

const defaultTopics: Topic[] = [
    { id: 'chu-de-1', title: 'Tư tưởng Hồ Chí Minh', description: 'Các câu hỏi về tư tưởng, đạo đức, phong cách Hồ Chí Minh.' },
    { id: 'chu-de-2', title: 'Lịch sử Đảng', description: 'Các câu hỏi về các kỳ đại hội và lịch sử Đảng Cộng sản Việt Nam.' },
];

export default function GdctTopicsPage() {
    const [topics, setTopics] = useState<Topic[]>([]);
    const [newTopicTitle, setNewTopicTitle] = useState("");
    const [newTopicDescription, setNewTopicDescription] = useState("");
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    useEffect(() => {
        const savedTopics = localStorage.getItem("gdct-topics");
        if (savedTopics) {
            setTopics(JSON.parse(savedTopics));
        } else {
            setTopics(defaultTopics);
        }
    }, []);

    const saveTopics = (newTopics: Topic[]) => {
        setTopics(newTopics);
        localStorage.setItem("gdct-topics", JSON.stringify(newTopics));
    };

    const handleAddTopic = () => {
        if (!newTopicTitle.trim() || !newTopicDescription.trim()) return;
        
        const newTopic: Topic = {
            id: `chu-de-${Date.now()}`,
            title: newTopicTitle,
            description: newTopicDescription,
        };
        const updatedTopics = [...topics, newTopic];
        saveTopics(updatedTopics);

        // Reset form and close dialog
        setNewTopicTitle("");
        setNewTopicDescription("");
        setIsDialogOpen(false);
    };

    const handleDeleteTopic = (topicId: string) => {
        const updatedTopics = topics.filter(topic => topic.id !== topicId);
        saveTopics(updatedTopics);
        // Also remove quiz data associated with the topic
        localStorage.removeItem(`quiz-gdct-${topicId}`);
    };

  return (
    <main className="flex min-h-screen flex-col items-center p-4 md:p-24 bg-background">
        <div className="w-full max-w-4xl">
            <div className="flex justify-between items-center mb-8">
                <Link href="/" className="inline-block">
                    <Button variant="ghost">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Trang chủ
                    </Button>
                </Link>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                         <Button>
                            <PlusCircle className="mr-2 h-4 w-4"/>
                            Thêm chủ đề mới
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Thêm chủ đề mới</DialogTitle>
                            <DialogDescription>
                                Nhập thông tin cho chủ đề mới của bạn trong mục Kiến thức GDCT.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="title" className="text-right">Tiêu đề</Label>
                                <Input id="title" value={newTopicTitle} onChange={(e) => setNewTopicTitle(e.target.value)} className="col-span-3" />
                            </div>
                             <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="description" className="text-right">Mô tả</Label>
                                <Input id="description" value={newTopicDescription} onChange={(e) => setNewTopicDescription(e.target.value)} className="col-span-3" />
                            </div>
                        </div>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button type="button" variant="secondary">Hủy</Button>
                            </DialogClose>
                            <Button type="button" onClick={handleAddTopic}>Lưu</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
            <div className="text-center mb-12">
                 <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">
                    Chủ đề Kiến thức GDCT
                </h1>
                <p className="text-lg text-foreground/80 font-body mt-2">
                    Chọn một chủ đề để bắt đầu hoặc điều chỉnh câu hỏi.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {topics.map((topic) => (
                    <Card key={topic.id} className="hover:shadow-lg transition-shadow duration-300 flex flex-col group relative">
                         <Button
                            variant="ghost"
                            size="icon"
                            className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => handleDeleteTopic(topic.id)}
                        >
                            <Trash2 className="h-4 w-4 text-destructive"/>
                        </Button>
                        <CardHeader>
                            <CardTitle className="font-headline">{topic.title}</CardTitle>
                            <CardDescription className="font-body">{topic.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow"></CardContent>
                        <CardFooter className="flex gap-4">
                             <Link href={`/quiz-gdct?topic=${topic.id}`} passHref className="flex-1">
                                <Button className="w-full">
                                    <Play className="mr-2 h-4 w-4"/>
                                    Bắt đầu
                                </Button>
                            </Link>
                            <Link href={`/edit-quiz?category=gdct&topic=${topic.id}`} passHref className="flex-1">
                                <Button variant="outline" className="w-full">
                                    <Settings className="mr-2 h-4 w-4"/>
                                    Điều chỉnh
                                </Button>
                            </Link>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    </main>
  );
}
