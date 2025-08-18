export interface Field {
    id: number;
    name: string;
    description?: string;
    created_at: Date;
    updated_at: Date;
  }
  
  export interface Topic {
    id: number;
    field_id: number;
    name: string;
    description?: string;
    created_at: Date;
    updated_at: Date;
  }
  
  export interface Question {
    id: number;
    topic_id: number;
    question_text: string;
    answer_options: {
      [key: string]: string;
    };
    correct_answer: string;
    explanation?: string;
    difficulty_level: 'easy' | 'medium' | 'hard';
    created_at: Date;
    updated_at: Date;
  }