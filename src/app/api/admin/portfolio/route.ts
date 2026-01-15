import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const portfolio = await prisma.portfolio.findMany({
      orderBy: { ordine: 'asc' },
    });
    return NextResponse.json(portfolio);
  } catch (error) {
    console.error('Errore:', error);
    return NextResponse.json({ error: 'Errore server' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const item = await prisma.portfolio.create({
      data: {
        titolo: body.titolo,
        descrizione: body.descrizione,
        immagine: body.immagine,
        link: body.link || null,
        ordine: body.ordine || 0,
      },
    });
    return NextResponse.json(item, { status: 201 });
  } catch (error) {
    console.error('Errore:', error);
    return NextResponse.json({ error: 'Errore server' }, { status: 500 });
  }
}
