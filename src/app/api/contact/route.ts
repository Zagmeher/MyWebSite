import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import nodemailer from 'nodemailer';

// Configurazione SMTP per angeloiandolo.it
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.angeloiandolo.it',
  port: parseInt(process.env.SMTP_PORT || '465'),
  secure: true, // SSL
  auth: {
    user: process.env.SMTP_USER || 'sender@angeloiandolo.it',
    pass: process.env.SMTP_PASSWORD || '',
  },
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { nome, email, messaggio } = body;

    if (!nome || !email || !messaggio) {
      return NextResponse.json(
        { error: 'Tutti i campi sono obbligatori' },
        { status: 400 }
      );
    }

    // Salva nel database
    const nuovoMessaggio = await prisma.messaggio.create({
      data: {
        nome,
        email,
        messaggio,
      },
    });

    // Invia email a info@angeloiandolo.it
    try {
      await transporter.sendMail({
        from: '"Sito Web Angelo Iandolo" <sender@angeloiandolo.it>',
        to: 'info@angeloiandolo.it',
        replyTo: email, // Per rispondere direttamente al mittente
        subject: `Nuovo messaggio da ${nome}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #f59e0b; border-bottom: 2px solid #f59e0b; padding-bottom: 10px;">
              Nuovo messaggio dal sito web
            </h2>
            <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p><strong>Nome:</strong> ${nome}</p>
              <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
              <p><strong>Messaggio:</strong></p>
              <div style="background: white; padding: 15px; border-left: 4px solid #f59e0b; margin-top: 10px;">
                ${messaggio.replace(/\n/g, '<br>')}
              </div>
            </div>
            <p style="color: #64748b; font-size: 12px; margin-top: 30px;">
              Questo messaggio è stato inviato automaticamente dal modulo di contatto del sito angeloiandolo.it
            </p>
          </div>
        `,
        text: `Nuovo messaggio da ${nome}\n\nEmail: ${email}\n\nMessaggio:\n${messaggio}`,
      });
      console.log('Email inviata con successo a info@angeloiandolo.it');
    } catch (emailError) {
      console.error('Errore invio email:', emailError);
      // Non blocchiamo la risposta anche se l'email fallisce
      // Il messaggio è comunque salvato nel database
    }

    return NextResponse.json(
      { success: true, id: nuovoMessaggio.id },
      { status: 201 }
    );
  } catch (error) {
    console.error('Errore salvataggio messaggio:', error);
    return NextResponse.json(
      { error: 'Errore interno del server' },
      { status: 500 }
    );
  }
}
