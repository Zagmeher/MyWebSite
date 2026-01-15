import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const messaggio = await prisma.messaggio.update({
      where: { id: parseInt(id) },
      data: { letto: body.letto },
    });
    return NextResponse.json(messaggio);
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
    await prisma.messaggio.delete({
      where: { id: parseInt(id) },
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Errore:', error);
    return NextResponse.json({ error: 'Errore server' }, { status: 500 });
  }
}
