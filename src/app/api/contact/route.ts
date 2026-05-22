import { NextResponse } from 'next/server';

interface ContactBody {
  name: string;
  phone: string;
  service: string;
  message: string;
  _hp?: string;
}

export async function POST(request: Request) {
  try {
    const body: ContactBody = await request.json();

    // Honeypot check — bots fill hidden fields
    if (body._hp) {
      return NextResponse.json({ ok: true }); // Silently reject
    }

    // Basic validation
    if (!body.name || !body.phone || !body.service || !body.message) {
      return NextResponse.json({ error: 'Todos os campos são obrigatórios.' }, { status: 400 });
    }

    // TODO: Integrate with email service (Resend, SendGrid, etc.)
    // For now, log the contact request
    console.log('[CONTACT]', {
      name: body.name,
      phone: body.phone,
      service: body.service,
      message: body.message.substring(0, 200),
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Erro interno. Tente novamente.' }, { status: 500 });
  }
}
