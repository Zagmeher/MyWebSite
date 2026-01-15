import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const messaggi = await prisma.messaggio.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(messaggi);
  } catch (error) {
    console.error('Errore:', error);
    return NextResponse.json({ error: 'Errore server' }, { status: 500 });
  }
}
