import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Play, Settings, PlusCircle } from "lucide-react";

const topics = [
    { id: 'hien-phap', title: 'Hiến pháp', description: 'Các câu hỏi về Hiến pháp nước Cộng hòa xã hội chủ nghĩa Việt Nam.' },
    { id: 'luat-hinh-su', title: 'Luật Hình sự', description: 'Các câu hỏi về Bộ luật Hình sự và các quy định liên quan.' },
];

export default function PhapLuatTopicsPage() {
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
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4"/>
                    Thêm chủ đề mới
                </Button>
            </div>
            <div className="text-center mb-12">
                 <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">
                    Chủ đề Kiến thức Pháp luật
                </h1>
                <p className="text-lg text-foreground/80 font-body mt-2">
                    Chọn một chủ đề để bắt đầu hoặc điều chỉnh câu hỏi.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {topics.map((topic) => (
                    <Card key={topic.id} className="hover:shadow-lg transition-shadow duration-300 flex flex-col">
                        <CardHeader>
                            <CardTitle className="font-headline">{topic.title}</CardTitle>
                            <CardDescription className="font-body">{topic.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow"></CardContent>
                        <CardFooter className="flex gap-4">
                             <Link href={`/quiz-phapluat?topic=${topic.id}`} passHref className="flex-1">
                                <Button className="w-full">
                                    <Play className="mr-2 h-4 w-4"/>
                                    Bắt đầu
                                </Button>
                            </Link>
                             <Link href={`/edit-quiz?category=phapluat&topic=${topic.id}`} passHref className="flex-1">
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
