import { QuestionGenerator } from "@/components/question-generator";
import { ArrowLeft } from "lucide-react";
import Link from 'next/link';
import { Button } from "@/components/ui/button";

export default function GeneratePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-background">
      <div className="w-full max-w-3xl">
        <Link href="/" className="mb-8 inline-block">
            <Button variant="ghost">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Trang chủ
            </Button>
        </Link>
        <QuestionGenerator />
      </div>
    </main>
  );
}
