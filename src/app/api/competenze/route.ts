import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const competenze = await prisma.competenza.findMany({
      orderBy: { ordine: 'asc' },
    });
    return NextResponse.json(competenze);
  } catch (error) {
    console.error('Errore recupero competenze:', error);
    return NextResponse.json(
      { error: 'Errore interno del server' },
      { status: 500 }
    );
  }
}
