import { NextRequest, NextResponse } from 'next/server';
import mysql from 'mysql2/promise';

const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'nextmyweb',
};

// GET - Serve l'immagine del logo dal database
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    const connection = await mysql.createConnection(dbConfig);
    
    let query = 'SELECT immagine, mime_type FROM img_logo ORDER BY id DESC LIMIT 1';
    let params: (string | number)[] = [];
    
    if (id) {
      query = 'SELECT immagine, mime_type FROM img_logo WHERE id = ?';
      params = [parseInt(id)];
    }
    
    const [rows] = await connection.execute(query, params);
    await connection.end();
    
    const logos = rows as { immagine: Buffer; mime_type: string }[];
    
    if (logos.length === 0) {
      return new NextResponse('Logo non trovato', { status: 404 });
    }
    
    const logo = logos[0];
    
    return new NextResponse(logo.immagine, {
      headers: {
        'Content-Type': logo.mime_type,
        'Cache-Control': 'public, max-age=31536000',
      },
    });
  } catch (error) {
    console.error('Errore GET logo image:', error);
    return new NextResponse('Errore nel recupero dell\'immagine', { status: 500 });
  }
}
