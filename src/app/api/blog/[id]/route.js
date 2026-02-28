import { NextResponse } from 'next/server'
import { getPool } from '@/lib/db'

export async function DELETE(request) {
  try {
    const url = new URL(request.url);
    const id = Number(url.pathname.split("/").pop());

    console.log("DELETE ID:", id);

    if (!id) {
      return NextResponse.json(
        { error: "INVALID_ID", message: `Received: ${id}` },
        { status: 400 }
      );
    }

    const pool = getPool();

    const [result] = await pool.query(
      "DELETE FROM blog WHERE id = ?",
      [id]
    );

    return NextResponse.json({
      success: true,
      affectedRows: result.affectedRows,
    });

  } catch (err) {
    return NextResponse.json(
      { error: "DB_ERROR", message: err.message },
      { status: 500 }
    );
  }
}


export async function PUT(request, context) {
  try {
    const params = await context.params   // ✅ IMPORTANT
    const id = Number(params?.id)

    console.log("PUT PARAMS:", params)

    if (!id || isNaN(id)) {
      return NextResponse.json(
        { error: 'INVALID_ID', message: `Received: ${params?.id}` },
        { status: 400 }
      )
    }

    const body = await request.json()
    const { title, image, date, time, tagline, paragraph } = body

    const pool = getPool()

    await pool.query(
      `UPDATE blog 
       SET title=?, imgurl=?, date=?, time=?, short_heading=?, short_desc=? 
       WHERE id=?`,
      [title, image, date || null, time || null, tagline || '', paragraph || '', id]
    )

    return NextResponse.json({ message: 'Updated successfully' })

  } catch (e) {
    return NextResponse.json(
      { error: 'DB_ERROR', message: e.message },
      { status: 500 }
    )
  }
}