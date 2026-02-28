import { NextResponse } from 'next/server'
import { getPool } from '@/lib/db'
import { join } from 'path'
import { writeFile } from 'fs/promises'

export async function PUT(request) {
  try {
    const url = new URL(request.url);
    const id = Number(url.pathname.split("/").pop());

    if (isNaN(id) || id <= 0) {
      return NextResponse.json(
        { error: 'INVALID_ID', message: 'A valid numeric ID is required.' },
        { status: 400 }
      );
    }

    const formData = await request.formData();
    const title = formData.get('title');
    const imgurl = formData.get('imgurl');
    const file = formData.get('file');
    let image = formData.get('image');

    let imageFilename = image;

    if (file) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const filename = `${Date.now()}_${file.name}`;
      const path = join(process.cwd(), 'public/assets/dbimg/portfolio', filename);
      await writeFile(path, buffer);
      imageFilename = filename;
    }

    const pool = getPool();

    const [result] = await pool.query(
      'UPDATE web_portfolio SET title=?, imgurl=?, image=? WHERE id=?',
      [title, imgurl, imageFilename, id]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json(
        { error: 'NOT_FOUND', message: `Item with ID ${id} not found.` },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true });

  } catch (e) {
    return NextResponse.json(
      { error: 'DB_ERROR', message: e.message },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    const url = new URL(request.url);
    const id = Number(url.pathname.split("/").pop());

    if (isNaN(id) || id <= 0) {
      return NextResponse.json(
        { error: 'INVALID_ID', message: 'A valid numeric ID is required.' },
        { status: 400 }
      );
    }

    const pool = getPool();

    const [result] = await pool.query(
      'DELETE FROM web_portfolio WHERE id=?',
      [id]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json(
        { error: 'NOT_FOUND', message: `Item with ID ${id} not found.` },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true });

  } catch (e) {
    return NextResponse.json(
      { error: 'DB_ERROR', message: e.message },
      { status: 500 }
    );
  }
}
