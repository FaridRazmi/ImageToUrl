import { put } from '@vercel/blob';
import { NextResponse } from 'next/server';

export async function POST(request: Request): Promise<NextResponse> {
  try {
    const { searchParams } = new URL(request.url);
    const filename = searchParams.get('filename');

    if (!filename) {
      return NextResponse.json({ error: 'Filename is required' }, { status: 400 });
    }

    if (!request.body) {
      return NextResponse.json({ error: 'Request body is empty' }, { status: 400 });
    }

    // Attempting to upload using Vercel Blob
    // You'll need BLOB_READ_WRITE_TOKEN set in your environment variables
    const blob = await put(filename, request.body, {
      access: 'public',
    });

    return NextResponse.json(blob);
  } catch (error: any) {
    console.error("Upload error:", error);
    // Vercel Blob requires the token to be set.
    return NextResponse.json(
      { error: 'Upload failed. Please ensure BLOB_READ_WRITE_TOKEN is correctly configured in Vercel.' },
      { status: 500 }
    );
  }
}
