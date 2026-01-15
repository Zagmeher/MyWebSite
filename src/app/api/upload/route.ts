import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import mysql from 'mysql2/promise';

const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'nextmyweb',
};

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const type = formData.get('type') as string; // 'portfolio' o 'profile'

    if (!file) {
      return NextResponse.json({ error: 'Nessun file caricato' }, { status: 400 });
    }

    // Verifica il tipo di file
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Tipo di file non supportato. Usa JPG, PNG, GIF o WebP.' },
        { status: 400 }
      );
    }

    // Limita la dimensione (5MB max)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: 'File troppo grande. Massimo 5MB.' },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Genera nome file univoco
    const timestamp = Date.now();
    const originalName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
    const fileName = `${timestamp}-${originalName}`;

    // Determina la cartella di destinazione
    let uploadDir: string;
    let publicPath: string;

    if (type === 'logo') {
      // Salva il logo direttamente nel database
      const connection = await mysql.createConnection(dbConfig);
      
      await connection.execute(
        'INSERT INTO img_logo (immagine, mime_type) VALUES (?, ?)',
        [buffer, file.type]
      );
      
      // Recupera l'ID del logo appena inserito
      const [result] = await connection.execute('SELECT LAST_INSERT_ID() as id');
      const insertResult = result as { id: number }[];
      const logoId = insertResult[0]?.id || Date.now();
      
      await connection.end();
      
      return NextResponse.json({ 
        success: true, 
        url: `/api/admin/logo/image?id=${logoId}&t=${Date.now()}`,
        message: 'Logo caricato con successo' 
      });
    } else if (type === 'profile') {
      uploadDir = path.join(process.cwd(), 'public', 'images', 'profilo');
      const profileFileName = `profilo-${fileName}`;
      const filePath = path.join(uploadDir, profileFileName);
      
      await mkdir(uploadDir, { recursive: true });
      await writeFile(filePath, buffer);
      
      publicPath = `/images/profilo/${profileFileName}`;

      // Aggiorna il database
      const connection = await mysql.createConnection(dbConfig);
      
      // Disattiva tutte le immagini precedenti
      await connection.execute('UPDATE immagine_profilo SET attiva = FALSE');
      
      // Inserisce la nuova immagine come attiva
      await connection.execute(
        'INSERT INTO immagine_profilo (path, attiva) VALUES (?, TRUE)',
        [publicPath]
      );
      
      await connection.end();
    } else {
      uploadDir = path.join(process.cwd(), 'public', 'images', 'portfolio');
      const filePath = path.join(uploadDir, fileName);
      
      await mkdir(uploadDir, { recursive: true });
      await writeFile(filePath, buffer);
      
      publicPath = `/images/portfolio/${fileName}`;
    }

    return NextResponse.json({ 
      success: true, 
      path: publicPath,
      message: 'File caricato con successo' 
    });
  } catch (error) {
    console.error('Errore upload:', error);
    return NextResponse.json(
      { error: 'Errore durante il caricamento del file' },
      { status: 500 }
    );
  }
}

// Rimuovi la config deprecata - Next.js App Router gestisce FormData automaticamente
