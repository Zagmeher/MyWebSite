import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const item = await prisma.portfolio.update({
      where: { id: parseInt(id) },
      data: {
        titolo: body.titolo,
        descrizione: body.descrizione,
        immagine: body.immagine,
        link: body.link || null,
        ordine: body.ordine,
      },
    });
    return NextResponse.json(item);
  } catch (error) {
    console.error('Errore:', error);
    return NextResponse.json({ error: 'Errore server' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.portfolio.delete({
      where: { id: parseInt(id) },
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Errore:', error);
    return NextResponse.json({ error: 'Errore server' }, { status: 500 });
  }
}
