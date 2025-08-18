import { RowDataPacket } from 'mysql2';
import pool from '../config/database';
import { Field, Topic, Question } from '../types/quiz';

export class QuizService {
  // Fields
  async getAllFields(): Promise<Field[]> {
    const [rows] = await pool.query<RowDataPacket[]>('SELECT * FROM fields');
    return rows as Field[];
  }

  async getFieldById(id: number): Promise<Field | null> {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM fields WHERE id = ?',
      [id]
    );
    return rows[0] as Field || null;
  }

  // Topics
  async getTopicsByFieldId(fieldId: number): Promise<Topic[]> {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM topics WHERE field_id = ?',
      [fieldId]
    );
    return rows as Topic[];
  }

  async getTopicById(id: number): Promise<Topic | null> {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM topics WHERE id = ?',
      [id]
    );
    return rows[0] as Topic || null;
  }

  // Questions
  async getQuestionsByTopicId(topicId: number): Promise<Question[]> {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM questions WHERE topic_id = ?',
      [topicId]
    );
    return rows.map(row => ({
      ...row,
      answer_options: JSON.parse(row.answer_options as string)
    })) as Question[];
  }

  async getQuestionById(id: number): Promise<Question | null> {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM questions WHERE id = ?',
      [id]
    );
    if (!rows[0]) return null;
    return {
      ...rows[0],
      answer_options: JSON.parse(rows[0].answer_options as string)
    } as Question;
  }

  // Add new question
  async addQuestion(question: Omit<Question, 'id' | 'created_at' | 'updated_at'>): Promise<number> {
    const { topic_id, question_text, answer_options, correct_answer, explanation, difficulty_level } = question;
    const [result] = await pool.query(
      'INSERT INTO questions (topic_id, question_text, answer_options, correct_answer, explanation, difficulty_level) VALUES (?, ?, ?, ?, ?, ?)',
      [topic_id, question_text, JSON.stringify(answer_options), correct_answer, explanation, difficulty_level]
    );
    return (result as any).insertId;
  }

  // Update question
  async updateQuestion(id: number, question: Partial<Question>): Promise<boolean> {
    const updates: string[] = [];
    const values: any[] = [];

    Object.entries(question).forEach(([key, value]) => {
      if (key === 'answer_options') {
        updates.push(`${key} = ?`);
        values.push(JSON.stringify(value));
      } else if (key !== 'id' && key !== 'created_at' && key !== 'updated_at') {
        updates.push(`${key} = ?`);
        values.push(value);
      }
    });

    values.push(id);

    const [result] = await pool.query(
      `UPDATE questions SET ${updates.join(', ')} WHERE id = ?`,
      values
    );

    return (result as any).affectedRows > 0;
  }

  // Delete question
  async deleteQuestion(id: number): Promise<boolean> {
    const [result] = await pool.query(
      'DELETE FROM questions WHERE id = ?',
      [id]
    );
    return (result as any).affectedRows > 0;
  }
}