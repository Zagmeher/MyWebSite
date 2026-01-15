import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const competenze = await prisma.competenza.findMany({
      orderBy: { ordine: 'asc' },
    });
    return NextResponse.json(competenze);
  } catch (error) {
    console.error('Errore:', error);
    return NextResponse.json({ error: 'Errore server' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const competenza = await prisma.competenza.create({
      data: {
        titolo: body.titolo,
        valore: body.valore,
        ordine: body.ordine || 0,
      },
    });
    return NextResponse.json(competenza, { status: 201 });
  } catch (error) {
    console.error('Errore:', error);
    return NextResponse.json({ error: 'Errore server' }, { status: 500 });
  }
}
