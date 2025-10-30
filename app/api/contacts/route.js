import dbConnect from '@/lib/dbConnect';
import Contact from '@/modals/Contact';
import { NextResponse } from 'next/server';

export async function GET() {
  await dbConnect();
  try {
    const contacts = await Contact.find({});
    return NextResponse.json({ success: true, data: contacts });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function POST(request) {
  await dbConnect();
  try {
    const body = await request.json();
    const contact = await Contact.create(body);
    return NextResponse.json({ success: true, data: contact }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
