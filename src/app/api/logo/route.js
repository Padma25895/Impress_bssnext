import { NextResponse } from 'next/server'
import { getPool } from '@/lib/db'
import { join } from 'path'
import { writeFile } from 'fs/promises'

export async function GET(request) {
  try {
    const pool = getPool()
    const [rows] = await pool.query('SELECT * FROM logo ORDER BY id DESC')
    return NextResponse.json({ items: rows })
  } catch (e) {
    return NextResponse.json({ error: 'DB_ERROR', message: e.message }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    const formData = await request.formData();
    const title = formData.get('title');
    const file = formData.get('file');

    if (!file) {
      return NextResponse.json(
        { error: 'VALIDATION', message: 'Image file is required' },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const filename = `${Date.now()}_${file.name}`;
    const path = join(process.cwd(), 'public/assets/dbimg/logo', filename);
    await writeFile(path, buffer);

    const pool = getPool();
    const [result] = await pool.query(
      'INSERT INTO logo (title, image) VALUES (?, ?)',
      [title, filename]
    );

    return NextResponse.json({ id: result.insertId, title, image: filename }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: 'DB_ERROR', message: e.message }, { status: 500 });
  }
}
