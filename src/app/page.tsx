import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Sparkles, Scale, GraduationCap, Gavel, BrainCircuit } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-24 bg-background">
      <div className="text-center mb-12">
        <div className="flex justify-center items-center gap-4 mb-4">
          <Scale className="h-12 w-12 text-primary" />
          <h1 className="text-5xl md:text-7xl font-headline font-bold text-primary">
            Semi
          </h1>
        </div>
        <p className="text-lg md:text-xl text-foreground/80 font-body max-w-2xl mx-auto">
          Kiểm tra kiến thức của bạn về chính trị, luật pháp và quân đội Việt
          Nam.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 w-full max-w-6xl">
        <Card className="hover:shadow-lg transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <BrainCircuit className="h-6 w-6 text-primary" />
              Kiến thức thường trực
            </CardTitle>
            <CardDescription className="font-body">
              Các chủ đề kiến thức chung do bạn tự tạo và quản lý.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/topics/thuongtruc" passHref>
              <Button className="w-full font-bold">Xem chủ đề</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <GraduationCap className="h-6 w-6 text-primary" />
              Kiến thức GDCT
            </CardTitle>
            <CardDescription className="font-body">
              Câu hỏi trắc nghiệm về giáo dục chính trị.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/topics/gdct" passHref>
              <Button className="w-full font-bold">Xem chủ đề</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <Gavel className="h-6 w-6 text-primary" />
              Kiến thức Pháp luật
            </CardTitle>
            <CardDescription className="font-body">
              Câu hỏi trắc nghiệm về hệ thống pháp luật Việt Nam.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/topics/phapluat" passHref>
              <Button className="w-full font-bold">Xem chủ đề</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <Sparkles className="h-6 w-6 text-accent" />
              Tạo câu hỏi bằng AI
            </CardTitle>
            <CardDescription className="font-body">
              Sử dụng AI để tạo bộ câu hỏi mới từ tài liệu của bạn.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/generate" passHref>
              <Button variant="secondary" className="w-full font-bold">
                Tạo câu hỏi
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
