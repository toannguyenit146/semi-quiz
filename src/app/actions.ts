"use server";

import { generateQuestionsFromDocuments, GenerateQuestionsFromDocumentsOutput } from "@/ai/flows/generate-questions";
import { z } from "zod";
import { revalidatePath } from "next/cache";

const generateQuestionsSchema = z.object({
  documentContent: z.string().min(100, "Nội dung tài liệu phải có ít nhất 100 ký tự."),
  numberOfQuestions: z.coerce.number().min(1).max(10),
});

export type FormState = {
  message: string;
  questions?: GenerateQuestionsFromDocumentsOutput['questions'];
  issues?: z.ZodIssue[];
};

export async function generateQuestionsAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = generateQuestionsSchema.safeParse({
    documentContent: formData.get("documentContent"),
    numberOfQuestions: formData.get("numberOfQuestions"),
  });

  if (!validatedFields.success) {
    return {
      message: "Vui lòng kiểm tra lại các trường đã nhập.",
      issues: validatedFields.error.issues,
    };
  }

  try {
    const result = await generateQuestionsFromDocuments(validatedFields.data);
    if (result && result.questions && result.questions.length > 0) {
      revalidatePath("/generate");
      return { message: "Tạo câu hỏi thành công!", questions: result.questions };
    } else {
      return { message: "AI không thể tạo câu hỏi từ tài liệu này. Vui lòng thử lại với nội dung khác." };
    }
  } catch (error) {
    console.error(error);
    return { message: "Đã xảy ra lỗi khi tạo câu hỏi. Vui lòng thử lại." };
  }
}
