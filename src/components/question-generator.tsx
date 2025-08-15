"use client";

import { useFormState, useFormStatus } from "react-dom";
import { useRouter } from "next/navigation";
import { useEffect, useRef, ChangeEvent } from "react";
import { generateQuestionsAction, FormState } from "@/app/actions";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal, Sparkles, Loader2, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const initialState: FormState = {
  message: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full font-bold" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
      {pending ? "Đang tạo..." : "Tạo bộ câu hỏi"}
    </Button>
  );
}

export function QuestionGenerator() {
  const [state, formAction] = useFormState(generateQuestionsAction, initialState);
  const router = useRouter();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result;
        if (typeof text === 'string' && textAreaRef.current) {
          textAreaRef.current.value = text;
        }
      };
      reader.readAsText(file);
    }
  };

  useEffect(() => {
    if (state.message) {
      if (state.questions) {
        toast({
          title: "Thành công!",
          description: state.message,
        });
        sessionStorage.setItem('customQuiz', JSON.stringify(state.questions));
        router.push('/quiz?custom=true');
      } else {
        toast({
            title: "Đã có lỗi xảy ra",
            description: state.message,
            variant: "destructive",
        });
      }
    }
  }, [state, router, toast]);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Tạo câu hỏi bằng AI</CardTitle>
        <CardDescription className="font-body">
          Dán nội dung hoặc tải lên một tệp văn bản (.txt, .md) để AI tạo ra các câu hỏi trắc nghiệm.
        </CardDescription>
      </CardHeader>
      <form action={formAction}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between items-center">
                <Label htmlFor="documentContent">Nội dung tài liệu</Label>
                <Button type="button" variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
                    <Upload className="mr-2 h-4 w-4" />
                    Tải tệp lên
                </Button>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept=".txt,.md,.text"
                />
            </div>
            <Textarea
              ref={textAreaRef}
              id="documentContent"
              name="documentContent"
              placeholder="Dán nội dung vào đây. Nội dung cần đủ dài và chi tiết để AI có thể hoạt động hiệu quả."
              rows={15}
              required
            />
            {state.issues?.find(issue => issue.path.includes('documentContent')) && (
              <p className="text-sm text-destructive">{state.issues.find(issue => issue.path.includes('documentContent'))?.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="numberOfQuestions">Số lượng câu hỏi (1-10)</Label>
            <Input
              id="numberOfQuestions"
              name="numberOfQuestions"
              type="number"
              defaultValue={5}
              min={1}
              max={10}
              required
            />
             {state.issues?.find(issue => issue.path.includes('numberOfQuestions')) && (
              <p className="text-sm text-destructive">{state.issues.find(issue => issue.path.includes('numberOfQuestions'))?.message}</p>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </form>
    </Card>
  );
}
