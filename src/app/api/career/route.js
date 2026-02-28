import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { join } from 'path';
import { writeFile, mkdir } from 'fs/promises';

export async function POST(request) {
  try {
    const formData = await request.formData();
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const job_description = formData.get('job_description');
    const experience = formData.get('experience');
    const resume = formData.get('resume');

    if (!resume) {
      return NextResponse.json(
        { message: 'Resume file is required' },
        { status: 400 }
      );
    }

    const uploadDir = join(process.cwd(), 'public/assets/resumes');
    await mkdir(uploadDir, { recursive: true });

    const bytes = await resume.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const filename = `${Date.now()}_${resume.name}`;
    const filePath = join(uploadDir, filename);

    await writeFile(filePath, buffer);

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: 'padma@impressbss.com',
      subject: 'New Career Application',
      html: `
        <h3>New Career Application</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Job Description:</strong> ${job_description}</p>
        <p><strong>Experience:</strong> ${experience}</p>
      `,
      attachments: [
        {
          filename: resume.name,
          path: filePath,
        },
      ],
    });

    return NextResponse.json(
      { message: 'Application submitted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('FULL ERROR:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}