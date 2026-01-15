import { NextRequest, NextResponse } from 'next/server';
import mysql from 'mysql2/promise';

const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'nextmyweb',
};

// GET - Recupera l'immagine profilo attiva
export async function GET() {
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute(
      'SELECT * FROM immagine_profilo WHERE attiva = TRUE ORDER BY id DESC LIMIT 1'
    );
    await connection.end();

    const profilo = (rows as any[])[0] || null;
    return NextResponse.json(profilo);
  } catch (error) {
    console.error('Errore recupero profilo:', error);
    return NextResponse.json({ error: 'Errore recupero profilo' }, { status: 500 });
  }
}

// PUT - Aggiorna l'immagine profilo
export async function PUT(request: NextRequest) {
  try {
    const data = await request.json();
    const { path, nome_originale } = data;

    const connection = await mysql.createConnection(dbConfig);
    
    // Disattiva tutte le immagini precedenti
    await connection.execute('UPDATE immagine_profilo SET attiva = FALSE');
    
    // Inserisce la nuova immagine come attiva
    await connection.execute(
      'INSERT INTO immagine_profilo (path, nome_originale, descrizione, attiva) VALUES (?, ?, ?, TRUE)',
      [path, nome_originale, 'Immagine profilo aggiornata']
    );
    
    await connection.end();

    return NextResponse.json({ success: true, message: 'Immagine profilo aggiornata' });
  } catch (error) {
    console.error('Errore aggiornamento profilo:', error);
    return NextResponse.json({ error: 'Errore aggiornamento profilo' }, { status: 500 });
  }
}
