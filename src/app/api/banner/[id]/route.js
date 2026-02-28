import { NextResponse } from 'next/server'
import { getPool } from '@/lib/db'
import { join } from 'path'
import { writeFile } from 'fs/promises'

/* ===========================
   UPDATE BANNER
=========================== */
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

    const body = await request.json();
    const { title, image } = body;

    if (!image) {
      return NextResponse.json(
        { error: 'VALIDATION', message: 'Image is required' },
        { status: 400 }
      );
    }

    const pool = getPool();

    const [result] = await pool.query(
      'UPDATE banner SET title=?, imgurl=? WHERE id=?',
      [title || '', image, id]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json(
        { error: 'NOT_FOUND', message: `Banner with ID ${id} not found.` },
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

/* ===========================
   DELETE BANNER
=========================== */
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
      'DELETE FROM banner WHERE id=?',
      [id]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json(
        { error: 'NOT_FOUND', message: `Banner with ID ${id} not found.` },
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