import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { passkey } = await request.json();

    if (!passkey) {
      return NextResponse.json({ status: 'error', message: 'Passkey is required' }, { status: 400 });
    }

    // Google Apps Script ko call karke check karein ki key valid hai ya nahi
    const scriptUrl = 'https://script.google.com/macros/s/AKfycbyGPzFyBWn1YETl7m6OM0rMgCVpKcVtZQD-iUfAfeypL00kxF7L96vIq0mKuH9JHhlN_w/exec';
    const res = await fetch(`${scriptUrl}?key=${encodeURIComponent(passkey)}`);
    const json = await res.json();

    if (Array.isArray(json)) {
      return NextResponse.json({ 
        status: 'success', 
        token: passkey 
      });
    }

    return NextResponse.json({ 
      status: 'error', 
      message: 'Invalid executive passkey. Access denied.' 
    }, { status: 401 });

  } catch (error) {
    return NextResponse.json({ 
      status: 'error', 
      message: 'Failed to reach Google Sheets API' 
    }, { status: 500 });
  }
}