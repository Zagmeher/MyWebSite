import { NextRequest, NextResponse } from 'next/server';
import mysql from 'mysql2/promise';

const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'nextmyweb',
};

// GET - Recupera il logo attivo e le dimensioni
export async function GET() {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [rows] = await connection.execute(
      'SELECT id, mime_type, size_navbar, size_footer FROM img_logo ORDER BY id DESC LIMIT 1'
    );
    
    await connection.end();
    
    const logos = rows as { id: number; mime_type: string; size_navbar: number; size_footer: number }[];
    
    if (logos.length === 0) {
      return NextResponse.json({ url: null, sizeNavbar: 48, sizeFooter: 48 });
    }
    
    // Ritorna l'URL dell'API che servirà l'immagine
    return NextResponse.json({ 
      url: `/api/admin/logo/image?id=${logos[0].id}&t=${Date.now()}`,
      sizeNavbar: logos[0].size_navbar || 48,
      sizeFooter: logos[0].size_footer || 48
    });
  } catch (error) {
    console.error('Errore GET logo:', error);
    return NextResponse.json(
      { error: 'Errore nel recupero del logo' },
      { status: 500 }
    );
  }
}

// PUT - Aggiorna le dimensioni del logo
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { sizeNavbar, sizeFooter } = body;

    const connection = await mysql.createConnection(dbConfig);
    
    // Aggiorna le dimensioni nell'ultimo logo inserito
    await connection.execute(
      'UPDATE img_logo SET size_navbar = ?, size_footer = ? ORDER BY id DESC LIMIT 1',
      [sizeNavbar || 48, sizeFooter || 48]
    );
    
    await connection.end();
    
    return NextResponse.json({ success: true, message: 'Dimensioni aggiornate' });
  } catch (error) {
    console.error('Errore PUT logo:', error);
    return NextResponse.json(
      { error: 'Errore nell\'aggiornamento delle dimensioni' },
      { status: 500 }
    );
  }
}
