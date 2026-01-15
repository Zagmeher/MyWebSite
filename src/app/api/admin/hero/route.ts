import { NextResponse } from 'next/server';
import mysql from 'mysql2/promise';

const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'nextmyweb',
};

// GET - Recupera il contenuto hero
export async function GET() {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT titolo, descrizione FROM hero_content WHERE id = 1'
    );
    
    await connection.end();
    
    const content = rows as { titolo: string; descrizione: string }[];

    if (content.length === 0) {
      return NextResponse.json({
        titolo: 'Full Stack Developer & IT Specialist',
        descrizione: 'Perito informatico con solida esperienza in ambito sistemistico e help desk, unita a competenze trasversali in programmazione e sviluppo full stack. Approccio metodico e orientato all\'efficienza, sia lato hardware che software.'
      });
    }

    return NextResponse.json(content[0]);
  } catch (error) {
    console.error('Errore recupero hero content:', error);
    return NextResponse.json(
      { error: 'Errore durante il recupero del contenuto' },
      { status: 500 }
    );
  }
}

// PUT - Aggiorna il contenuto hero
export async function PUT(request: Request) {
  try {
    const { titolo, descrizione } = await request.json();

    if (!titolo || !descrizione) {
      return NextResponse.json(
        { error: 'Titolo e descrizione sono obbligatori' },
        { status: 400 }
      );
    }

    const connection = await mysql.createConnection(dbConfig);

    // Upsert - inserisce o aggiorna
    await connection.execute(
      `INSERT INTO hero_content (id, titolo, descrizione) 
       VALUES (1, ?, ?) 
       ON DUPLICATE KEY UPDATE titolo = ?, descrizione = ?`,
      [titolo, descrizione, titolo, descrizione]
    );
    
    await connection.end();

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Errore aggiornamento hero content:', error);
    return NextResponse.json(
      { error: 'Errore durante l\'aggiornamento' },
      { status: 500 }
    );
  }
}
