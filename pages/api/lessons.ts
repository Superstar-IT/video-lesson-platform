import type { NextApiRequest, NextApiResponse } from 'next';
import { Lesson } from '@/types/lesson';
import fs from 'fs';
import path from 'path';

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Lesson[] | { error: string }>
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const filePath = path.join(process.cwd(), 'data', 'lessons.json');
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const lessons = JSON.parse(fileContents) as Lesson[];
    res.status(200).json(lessons);
  } catch (error) {
    console.error('Error fetching lessons:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

