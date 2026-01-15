import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const portfolio = await prisma.portfolio.findMany({
      orderBy: { ordine: 'asc' },
    });
    return NextResponse.json(portfolio);
  } catch (error) {
    console.error('Errore recupero portfolio:', error);
    return NextResponse.json(
      { error: 'Errore interno del server' },
      { status: 500 }
    );
  }
}
