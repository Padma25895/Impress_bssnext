import { NextResponse } from 'next/server'
import { getPool } from '@/lib/db'
import { join } from 'path'
import { writeFile } from 'fs/promises'

/* ===========================
   GET BANNERS (WITH PAGINATION)
=========================== */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)

    const pageParam = searchParams.get('page')
    const limitParam = searchParams.get('limit')

    const page = Math.max(1, Number(pageParam || 1))
    const limit = Math.max(1, Math.min(50, Number(limitParam || 6)))
    const offset = (page - 1) * limit

    const pool = getPool()

    const [rows] = await pool.query(
      'SELECT id, title, imgurl AS image FROM banner ORDER BY id DESC LIMIT ? OFFSET ?',
      [limit, offset]
    )

    const [countRows] = await pool.query(
      'SELECT COUNT(*) AS total FROM banner'
    )

    const total = countRows?.[0]?.total || 0

    return NextResponse.json({
      items: rows,
      total,
      page,
      limit
    })

  } catch (e) {
    return NextResponse.json(
      { error: 'DB_ERROR', message: e.message },
      { status: 500 }
    )
  }
}


/* ===========================
   CREATE BANNER
=========================== */
export async function POST(request) {
  try {
    const body = await request.json()
    const { title, image } = body
    if (!image) {
      return NextResponse.json({ error: 'VALIDATION', message: 'image required' }, { status: 400 })
    }
    const pool = getPool()
    const [result] = await pool.query(
      'INSERT INTO banner (title, imgurl) VALUES (?, ?)',
      [title, image]
    )
    return NextResponse.json({ id: result.insertId }, { status: 201 })
  } catch (e) {
    return NextResponse.json({ error: 'DB_ERROR', message: e.message }, { status: 500 })
  }
}