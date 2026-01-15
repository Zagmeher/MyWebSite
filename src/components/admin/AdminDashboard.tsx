'use client';

import { useState, useEffect, useRef } from 'react';
import { signOut } from 'next-auth/react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Image from 'next/image';

type Tab = 'competenze' | 'portfolio' | 'utenti' | 'messaggi' | 'profilo' | 'logo' | 'hero';

interface Competenza {
  id: number;
  titolo: string;
  valore: number;
  ordine: number;
}

interface Portfolio {
  id: number;
  titolo: string;
  descrizione: string;
  immagine: string;
  link: string | null;
  ordine: number;
}

interface Utente {
  id: number;
  nome: string;
  email: string;
  admin: boolean;
}

interface Messaggio {
  id: number;
  nome: string;
  email: string;
  messaggio: string;
  letto: boolean;
  createdAt: string;
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('competenze');
  const [competenze, setCompetenze] = useState<Competenza[]>([]);
  const [portfolio, setPortfolio] = useState<Portfolio[]>([]);
  const [utenti, setUtenti] = useState<Utente[]>([]);
  const [messaggi, setMessaggi] = useState<Messaggio[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = async () => {
    setLoading(true);
    try {
      switch (activeTab) {
        case 'competenze':
          const compRes = await fetch('/api/admin/competenze');
          if (compRes.ok) setCompetenze(await compRes.json());
          break;
        case 'portfolio':
          const portRes = await fetch('/api/admin/portfolio');
          if (portRes.ok) setPortfolio(await portRes.json());
          break;
        case 'utenti':
          const userRes = await fetch('/api/admin/utenti');
          if (userRes.ok) setUtenti(await userRes.json());
          break;
        case 'messaggi':
          const msgRes = await fetch('/api/admin/messaggi');
          if (msgRes.ok) setMessaggi(await msgRes.json());
          break;
        case 'profilo':
          // Non c'è bisogno di caricare dati specifici
          break;
      }
    } catch (error) {
      console.error('Errore caricamento dati:', error);
    }
    setLoading(false);
  };

  const tabs: { key: Tab; label: string; icon: string }[] = [
    { key: 'hero', label: 'Hero Content', icon: '🏠' },
    { key: 'competenze', label: 'Competenze', icon: '💪' },
    { key: 'portfolio', label: 'Portfolio', icon: '📁' },
    { key: 'utenti', label: 'Utenti', icon: '👥' },
    { key: 'messaggi', label: 'Messaggi', icon: '✉️' },
    { key: 'profilo', label: 'Immagine Profilo', icon: '🖼️' },
    { key: 'logo', label: 'Logo Sito', icon: '🎨' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <Link
            href="/"
            className="text-slate-600 hover:text-amber-600 font-medium transition-colors"
          >
            ← Torna al sito
          </Link>
          <h1 className="text-3xl font-bold text-red-600 mt-2">Backend Management</h1>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: '/' })}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
        >
          Logout
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 ${
              activeTab === tab.key
                ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg'
                : 'bg-white text-slate-700 hover:bg-amber-100'
            }`}
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-gradient-to-br from-amber-100 to-cyan-100 rounded-3xl p-6 shadow-xl"
      >
        {loading && activeTab !== 'profilo' ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto"></div>
            <p className="mt-4 text-slate-600">Caricamento...</p>
          </div>
        ) : (
          <>
            {activeTab === 'hero' && (
              <HeroContentManager />
            )}
            {activeTab === 'competenze' && (
              <CompetenzeManager competenze={competenze} onReload={loadData} />
            )}
            {activeTab === 'portfolio' && (
              <PortfolioManager portfolio={portfolio} onReload={loadData} />
            )}
            {activeTab === 'utenti' && (
              <UtentiManager utenti={utenti} onReload={loadData} />
            )}
            {activeTab === 'messaggi' && (
              <MessaggiManager messaggi={messaggi} onReload={loadData} />
            )}
            {activeTab === 'profilo' && (
              <ProfileImageManager />
            )}
            {activeTab === 'logo' && (
              <LogoImageManager />
            )}
          </>
        )}
      </motion.div>
    </div>
  );
}

// Competenze Manager Component
function CompetenzeManager({
  competenze,
  onReload,
}: {
  competenze: Competenza[];
  onReload: () => void;
}) {
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState<Competenza | null>(null);
  const [formData, setFormData] = useState({ titolo: '', valore: 50, ordine: 0 });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editItem
      ? `/api/admin/competenze/${editItem.id}`
      : '/api/admin/competenze';
    const method = editItem ? 'PUT' : 'POST';

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    setShowForm(false);
    setEditItem(null);
    setFormData({ titolo: '', valore: 50, ordine: 0 });
    onReload();
  };

  const handleDelete = async (id: number) => {
    if (confirm('Sei sicuro di voler eliminare questa competenza?')) {
      await fetch(`/api/admin/competenze/${id}`, { method: 'DELETE' });
      onReload();
    }
  };

  const handleEdit = (item: Competenza) => {
    setEditItem(item);
    setFormData({ titolo: item.titolo, valore: item.valore, ordine: item.ordine });
    setShowForm(true);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Gestione Competenze</h2>
        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditItem(null);
            setFormData({ titolo: '', valore: 50, ordine: 0 });
          }}
          className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
        >
          {showForm ? 'Annulla' : '+ Aggiungi'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl mb-6 space-y-4">
          <div>
            <label className="block font-semibold text-slate-700 mb-2">Titolo</label>
            <input
              type="text"
              value={formData.titolo}
              onChange={(e) => setFormData({ ...formData, titolo: e.target.value })}
              required
              className="w-full px-4 py-2 border rounded-lg text-slate-700 placeholder:text-slate-400"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-2">
              Valore: {formData.valore}%
            </label>
            <div className="relative pt-1">
              <input
                type="range"
                min="0"
                max="100"
                value={formData.valore}
                onChange={(e) => setFormData({ ...formData, valore: parseInt(e.target.value) })}
                className="w-full h-3 bg-gradient-to-r from-slate-200 to-slate-300 rounded-full appearance-none cursor-pointer
                  [&::-webkit-slider-thumb]:appearance-none
                  [&::-webkit-slider-thumb]:w-6
                  [&::-webkit-slider-thumb]:h-6
                  [&::-webkit-slider-thumb]:rounded-full
                  [&::-webkit-slider-thumb]:bg-gradient-to-br
                  [&::-webkit-slider-thumb]:from-amber-400
                  [&::-webkit-slider-thumb]:to-orange-500
                  [&::-webkit-slider-thumb]:shadow-lg
                  [&::-webkit-slider-thumb]:shadow-amber-500/30
                  [&::-webkit-slider-thumb]:cursor-pointer
                  [&::-webkit-slider-thumb]:transition-transform
                  [&::-webkit-slider-thumb]:hover:scale-110
                  [&::-webkit-slider-thumb]:border-2
                  [&::-webkit-slider-thumb]:border-white
                  [&::-moz-range-thumb]:w-6
                  [&::-moz-range-thumb]:h-6
                  [&::-moz-range-thumb]:rounded-full
                  [&::-moz-range-thumb]:bg-gradient-to-br
                  [&::-moz-range-thumb]:from-amber-400
                  [&::-moz-range-thumb]:to-orange-500
                  [&::-moz-range-thumb]:shadow-lg
                  [&::-moz-range-thumb]:border-2
                  [&::-moz-range-thumb]:border-white
                  [&::-moz-range-thumb]:cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-2">Ordine</label>
            <input
              type="number"
              value={formData.ordine}
              onChange={(e) => setFormData({ ...formData, ordine: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-2 border rounded-lg text-slate-700"
            />
          </div>
          <button
            type="submit"
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
          >
            {editItem ? 'Aggiorna' : 'Salva'}
          </button>
        </form>
      )}

      <div className="grid gap-4">
        {competenze.map((comp) => (
          <div
            key={comp.id}
            className="bg-white p-4 rounded-xl flex justify-between items-center"
          >
            <div className="flex-1">
              <h3 className="font-semibold">{comp.titolo}</h3>
              <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                <div
                  className="bg-gradient-to-r from-amber-500 to-orange-500 h-2.5 rounded-full"
                  style={{ width: `${comp.valore}%` }}
                ></div>
              </div>
              <span className="text-sm text-slate-500">{comp.valore}%</span>
            </div>
            <div className="flex gap-2 ml-4">
              <button
                onClick={() => handleEdit(comp)}
                className="bg-amber-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-amber-600"
              >
                Modifica
              </button>
              <button
                onClick={() => handleDelete(comp.id)}
                className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600"
              >
                Elimina
              </button>
            </div>
          </div>
        ))}
        {competenze.length === 0 && (
          <p className="text-center text-slate-500 py-8">Nessuna competenza trovata.</p>
        )}
      </div>
    </div>
  );
}

// Portfolio Manager Component
function PortfolioManager({
  portfolio,
  onReload,
}: {
  portfolio: Portfolio[];
  onReload: () => void;
}) {
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState<Portfolio | null>(null);
  const [formData, setFormData] = useState({
    titolo: '',
    descrizione: '',
    immagine: '',
    link: '',
    ordine: 0,
  });
  const [uploading, setUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadMessage('');

    const formDataUpload = new FormData();
    formDataUpload.append('file', file);
    formDataUpload.append('type', 'portfolio');

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formDataUpload,
      });

      const data = await res.json();

      if (res.ok) {
        setFormData({ ...formData, immagine: data.path });
        setUploadMessage('✅ Immagine caricata con successo!');
      } else {
        setUploadMessage(`❌ ${data.error}`);
      }
    } catch {
      setUploadMessage('❌ Errore durante il caricamento');
    }

    setUploading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editItem
      ? `/api/admin/portfolio/${editItem.id}`
      : '/api/admin/portfolio';
    const method = editItem ? 'PUT' : 'POST';

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    setShowForm(false);
    setEditItem(null);
    setFormData({ titolo: '', descrizione: '', immagine: '', link: '', ordine: 0 });
    setUploadMessage('');
    onReload();
  };

  const handleDelete = async (id: number) => {
    if (confirm('Sei sicuro di voler eliminare questo progetto?')) {
      await fetch(`/api/admin/portfolio/${id}`, { method: 'DELETE' });
      onReload();
    }
  };

  const handleEdit = (item: Portfolio) => {
    setEditItem(item);
    setFormData({
      titolo: item.titolo,
      descrizione: item.descrizione,
      immagine: item.immagine,
      link: item.link || '',
      ordine: item.ordine,
    });
    setUploadMessage('');
    setShowForm(true);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Gestione Portfolio</h2>
        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditItem(null);
            setFormData({ titolo: '', descrizione: '', immagine: '', link: '', ordine: 0 });
            setUploadMessage('');
          }}
          className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
        >
          {showForm ? 'Annulla' : '+ Aggiungi'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl mb-6 space-y-4">
          <div>
            <label className="block font-semibold text-slate-700 mb-2">Titolo</label>
            <input
              type="text"
              value={formData.titolo}
              onChange={(e) => setFormData({ ...formData, titolo: e.target.value })}
              required
              className="w-full px-4 py-2 border rounded-lg text-slate-700 placeholder:text-slate-400"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-2">Descrizione</label>
            <textarea
              value={formData.descrizione}
              onChange={(e) => setFormData({ ...formData, descrizione: e.target.value })}
              required
              rows={3}
              className="w-full px-4 py-2 border rounded-lg text-slate-700 placeholder:text-slate-400"
            />
          </div>
          
          {/* Image Upload Section */}
          <div>
            <label className="block font-semibold text-slate-700 mb-2">Immagine</label>
            <div className="flex flex-col gap-3">
              <div className="flex gap-3">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept="image/jpeg,image/png,image/gif,image/webp"
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors disabled:opacity-50 flex items-center gap-2"
                >
                  {uploading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      Caricamento...
                    </>
                  ) : (
                    <>
                      📁 Sfoglia e Carica
                    </>
                  )}
                </button>
                <input
                  type="text"
                  value={formData.immagine}
                  onChange={(e) => setFormData({ ...formData, immagine: e.target.value })}
                  required
                  className="flex-1 px-4 py-2 border rounded-lg bg-gray-50 text-slate-700 placeholder:text-slate-400"
                  placeholder="Path immagine..."
                  readOnly
                />
              </div>
              {uploadMessage && (
                <p className={`text-sm ${uploadMessage.includes('✅') ? 'text-green-600' : 'text-red-600'}`}>
                  {uploadMessage}
                </p>
              )}
              {formData.immagine && (
                <div className="mt-2">
                  <p className="text-sm text-slate-500 mb-2">Anteprima:</p>
                  <div className="relative w-48 h-32 rounded-lg overflow-hidden border">
                    <Image
                      src={formData.immagine}
                      alt="Anteprima"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-2">Link (opzionale)</label>
            <input
              type="text"
              value={formData.link}
              onChange={(e) => setFormData({ ...formData, link: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg text-slate-700 placeholder:text-slate-400"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-2">Ordine</label>
            <input
              type="number"
              value={formData.ordine}
              onChange={(e) => setFormData({ ...formData, ordine: parseInt(e.target.value) || 0 })}
              className="w-full px-4 py-2 border rounded-lg text-slate-700"
            />
          </div>
          <button
            type="submit"
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
          >
            {editItem ? 'Aggiorna' : 'Salva'}
          </button>
        </form>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {portfolio.map((item) => (
          <div key={item.id} className="bg-white p-4 rounded-xl">
            <div className="flex gap-4">
              {item.immagine && (
                <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src={item.immagine}
                    alt={item.titolo}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{item.titolo}</h3>
                <p className="text-sm text-slate-500 mt-1 line-clamp-2">{item.descrizione}</p>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => handleEdit(item)}
                className="bg-amber-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-amber-600"
              >
                Modifica
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600"
              >
                Elimina
              </button>
            </div>
          </div>
        ))}
        {portfolio.length === 0 && (
          <p className="text-center text-slate-500 py-8 col-span-2">
            Nessun progetto trovato.
          </p>
        )}
      </div>
    </div>
  );
}

// Profile Image Manager Component
function ProfileImageManager() {
  const [uploading, setUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState('');
  const [imagePath, setImagePath] = useState('/images/Angelo.jpg');
  const [imageKey, setImageKey] = useState(Date.now());
  const [loading, setLoading] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadProfileImage();
  }, []);

  const loadProfileImage = async () => {
    try {
      const res = await fetch('/api/admin/profilo');
      if (res.ok) {
        const data = await res.json();
        if (data && data.path) {
          setImagePath(data.path);
        }
      }
    } catch (error) {
      console.error('Errore caricamento profilo:', error);
    }
    setLoading(false);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadMessage('');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', 'profile');

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        setUploadMessage('✅ Immagine profilo aggiornata con successo!');
        setImagePath(data.path);
        setImageKey(Date.now()); // Force image refresh
      } else {
        setUploadMessage(`❌ ${data.error}`);
      }
    } catch {
      setUploadMessage('❌ Errore durante il caricamento');
    }

    setUploading(false);
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto"></div>
        <p className="mt-4 text-slate-600">Caricamento...</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Immagine Profilo</h2>
      
      <div className="bg-white p-8 rounded-xl">
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Current Image Preview */}
          <div className="flex flex-col items-center">
            <p className="text-sm text-slate-500 mb-3">Immagine attuale:</p>
            <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-amber-500 shadow-xl">
              <Image
                key={imageKey}
                src={imagePath}
                alt="Immagine Profilo"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          </div>

          {/* Upload Section */}
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-lg font-semibold text-slate-700 mb-4">Cambia immagine profilo</h3>
            <p className="text-slate-600 mb-4">
              Seleziona una nuova immagine per sostituire quella attuale nella home page.
              <br />
              <span className="text-sm text-slate-500">
                Formati supportati: JPG, PNG, GIF, WebP (max 5MB)
              </span>
            </p>
            
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept="image/jpeg,image/png,image/gif,image/webp"
              className="hidden"
            />
            
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-amber-600 hover:to-orange-600 transition-all disabled:opacity-50 flex items-center gap-2 mx-auto md:mx-0"
            >
              {uploading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Caricamento...
                </>
              ) : (
                <>
                  📁 Sfoglia e Carica
                </>
              )}
            </button>

            {uploadMessage && (
              <p className={`mt-4 text-lg font-medium ${uploadMessage.includes('✅') ? 'text-green-600' : 'text-red-600'}`}>
                {uploadMessage}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Utenti Manager Component
function UtentiManager({
  utenti,
  onReload,
}: {
  utenti: Utente[];
  onReload: () => void;
}) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    password: '',
    admin: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/admin/utenti', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    setShowForm(false);
    setFormData({ nome: '', email: '', password: '', admin: false });
    onReload();
  };

  const handleDelete = async (id: number) => {
    if (confirm('Sei sicuro di voler eliminare questo utente?')) {
      await fetch(`/api/admin/utenti/${id}`, { method: 'DELETE' });
      onReload();
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Gestione Utenti</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
        >
          {showForm ? 'Annulla' : '+ Aggiungi'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl mb-6 space-y-4">
          <div>
            <label className="block font-semibold text-slate-700 mb-2">Nome</label>
            <input
              type="text"
              value={formData.nome}
              onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
              required
              className="w-full px-4 py-2 border rounded-lg text-slate-700 placeholder:text-slate-400"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="w-full px-4 py-2 border rounded-lg text-slate-700 placeholder:text-slate-400"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-2">Password</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
              className="w-full px-4 py-2 border rounded-lg text-slate-700 placeholder:text-slate-400"
            />
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="admin"
              checked={formData.admin}
              onChange={(e) => setFormData({ ...formData, admin: e.target.checked })}
              className="w-4 h-4"
            />
            <label htmlFor="admin" className="font-semibold">
              Amministratore
            </label>
          </div>
          <button
            type="submit"
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
          >
            Salva
          </button>
        </form>
      )}

      <div className="grid gap-4">
        {utenti.map((user) => (
          <div
            key={user.id}
            className="bg-white p-4 rounded-xl flex justify-between items-center"
          >
            <div>
              <h3 className="font-semibold">{user.nome}</h3>
              <p className="text-sm text-slate-500">{user.email}</p>
              {user.admin && (
                <span className="text-xs bg-amber-500 text-white px-2 py-1 rounded-full">
                  Admin
                </span>
              )}
            </div>
            <button
              onClick={() => handleDelete(user.id)}
              className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600"
            >
              Elimina
            </button>
          </div>
        ))}
        {utenti.length === 0 && (
          <p className="text-center text-slate-500 py-8">Nessun utente trovato.</p>
        )}
      </div>
    </div>
  );
}

// Messaggi Manager Component
function MessaggiManager({
  messaggi,
  onReload,
}: {
  messaggi: Messaggio[];
  onReload: () => void;
}) {
  const handleDelete = async (id: number) => {
    if (confirm('Sei sicuro di voler eliminare questo messaggio?')) {
      await fetch(`/api/admin/messaggi/${id}`, { method: 'DELETE' });
      onReload();
    }
  };

  const handleMarkRead = async (id: number) => {
    await fetch(`/api/admin/messaggi/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ letto: true }),
    });
    onReload();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Messaggi Ricevuti</h2>

      <div className="grid gap-4">
        {messaggi.map((msg) => (
          <div
            key={msg.id}
            className={`bg-white p-4 rounded-xl ${!msg.letto ? 'border-l-4 border-blue-500' : ''}`}
          >
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-semibold text-slate-700">{msg.nome}</h3>
                <p className="text-sm text-blue-600">{msg.email}</p>
              </div>
              <span className="text-xs text-slate-500">
                {new Date(msg.createdAt).toLocaleDateString('it-IT')}
              </span>
            </div>
            <p className="text-slate-700 mt-2">{msg.messaggio}</p>
            <div className="flex gap-2 mt-4">
              {!msg.letto && (
                <button
                  onClick={() => handleMarkRead(msg.id)}
                  className="bg-blue-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-600"
                >
                  Segna come letto
                </button>
              )}
              <button
                onClick={() => handleDelete(msg.id)}
                className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600"
              >
                Elimina
              </button>
            </div>
          </div>
        ))}
        {messaggi.length === 0 && (
          <p className="text-center text-slate-500 py-8">Nessun messaggio ricevuto.</p>
        )}
      </div>
    </div>
  );
}

// Logo Image Manager Component
function LogoImageManager() {
  const [uploading, setUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState('');
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [imageKey, setImageKey] = useState(Date.now());
  const [sizeNavbar, setSizeNavbar] = useState(48);
  const [sizeFooter, setSizeFooter] = useState(48);
  const [originalSizeNavbar, setOriginalSizeNavbar] = useState(48);
  const [originalSizeFooter, setOriginalSizeFooter] = useState(48);
  const [savingSize, setSavingSize] = useState(false);
  const [sizeMessage, setSizeMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadLogo();
  }, []);

  const loadLogo = async () => {
    try {
      const res = await fetch('/api/admin/logo');
      if (res.ok) {
        const data = await res.json();
        if (data && data.url) {
          setLogoUrl(data.url);
        }
        setSizeNavbar(data.sizeNavbar || 48);
        setSizeFooter(data.sizeFooter || 48);
        setOriginalSizeNavbar(data.sizeNavbar || 48);
        setOriginalSizeFooter(data.sizeFooter || 48);
      }
    } catch (error) {
      console.error('Errore caricamento logo:', error);
    }
    setLoading(false);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadMessage('');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', 'logo');

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        setUploadMessage('✅ Logo aggiornato con successo!');
        setLogoUrl(data.url);
        setImageKey(Date.now());
      } else {
        setUploadMessage(`❌ ${data.error}`);
      }
    } catch {
      setUploadMessage('❌ Errore durante il caricamento');
    }

    setUploading(false);
  };

  const handleSaveSize = async () => {
    setSavingSize(true);
    setSizeMessage('');

    try {
      const res = await fetch('/api/admin/logo', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sizeNavbar, sizeFooter }),
      });

      if (res.ok) {
        setSizeMessage('✅ Dimensioni salvate!');
        setOriginalSizeNavbar(sizeNavbar);
        setOriginalSizeFooter(sizeFooter);
      } else {
        setSizeMessage('❌ Errore nel salvataggio');
      }
    } catch {
      setSizeMessage('❌ Errore nel salvataggio');
    }

    setSavingSize(false);
  };

  const handleCancelSize = () => {
    setSizeNavbar(originalSizeNavbar);
    setSizeFooter(originalSizeFooter);
    setSizeMessage('');
  };

  const hasChanges = sizeNavbar !== originalSizeNavbar || sizeFooter !== originalSizeFooter;

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto"></div>
        <p className="mt-4 text-slate-600">Caricamento...</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Logo del Sito</h2>
      
      <div className="bg-white p-8 rounded-xl mb-6">
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Current Logo Preview */}
          <div className="flex flex-col items-center">
            <p className="text-sm text-slate-500 mb-3">Logo attuale:</p>
            <motion.div 
              className="relative w-24 h-24 rounded-2xl overflow-hidden border-4 border-amber-500 shadow-xl bg-gradient-to-br from-amber-400 via-orange-500 to-amber-600 flex items-center justify-center"
              whileHover={{ 
                scale: 1.05,
                rotate: 2,
                transition: { duration: 0.3 }
              }}
            >
              {logoUrl ? (
                <Image
                  key={imageKey}
                  src={logoUrl}
                  alt="Logo del sito"
                  fill
                  className="object-cover"
                  unoptimized
                />
              ) : (
                <div className="text-4xl">🎨</div>
              )}
            </motion.div>
            <p className="text-xs text-slate-400 mt-2">Passa il mouse per l&apos;animazione</p>
          </div>

          {/* Upload Section */}
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-lg font-semibold text-slate-700 mb-4">Cambia logo del sito</h3>
            <p className="text-slate-600 mb-4">
              Seleziona una nuova immagine per il logo del sito.
              <br />
              <span className="text-sm text-slate-500">
                Formati supportati: JPG, PNG, GIF, WebP (max 5MB)
              </span>
            </p>
            
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept="image/jpeg,image/png,image/gif,image/webp"
              className="hidden"
            />
            
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-amber-600 hover:to-orange-600 transition-all disabled:opacity-50 flex items-center gap-2 mx-auto md:mx-0"
            >
              {uploading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Caricamento...
                </>
              ) : (
                <>
                  📁 Sfoglia e Carica
                </>
              )}
            </button>

            {uploadMessage && (
              <p className={`mt-4 text-lg font-medium ${uploadMessage.includes('✅') ? 'text-green-600' : 'text-red-600'}`}>
                {uploadMessage}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Size Settings */}
      <div className="bg-white p-8 rounded-xl">
        <h3 className="text-lg font-semibold text-slate-700 mb-6">⚙️ Dimensioni Logo</h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* Navbar Size */}
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">
              Logo Header (Navbar) - px
            </label>
            <div className="flex items-center gap-4">
              <div className="flex-1 relative">
                <input
                  type="range"
                  min="32"
                  max="500"
                  value={sizeNavbar}
                  onChange={(e) => setSizeNavbar(Number(e.target.value))}
                  className="w-full h-3 bg-gradient-to-r from-slate-200 to-slate-300 rounded-full appearance-none cursor-pointer
                    [&::-webkit-slider-thumb]:appearance-none
                    [&::-webkit-slider-thumb]:w-6
                    [&::-webkit-slider-thumb]:h-6
                    [&::-webkit-slider-thumb]:rounded-full
                    [&::-webkit-slider-thumb]:bg-gradient-to-br
                    [&::-webkit-slider-thumb]:from-amber-400
                    [&::-webkit-slider-thumb]:to-orange-500
                    [&::-webkit-slider-thumb]:shadow-lg
                    [&::-webkit-slider-thumb]:shadow-amber-500/30
                    [&::-webkit-slider-thumb]:cursor-pointer
                    [&::-webkit-slider-thumb]:transition-transform
                    [&::-webkit-slider-thumb]:hover:scale-110
                    [&::-webkit-slider-thumb]:border-2
                    [&::-webkit-slider-thumb]:border-white
                    [&::-moz-range-thumb]:w-6
                    [&::-moz-range-thumb]:h-6
                    [&::-moz-range-thumb]:rounded-full
                    [&::-moz-range-thumb]:bg-gradient-to-br
                    [&::-moz-range-thumb]:from-amber-400
                    [&::-moz-range-thumb]:to-orange-500
                    [&::-moz-range-thumb]:shadow-lg
                    [&::-moz-range-thumb]:border-2
                    [&::-moz-range-thumb]:border-white
                    [&::-moz-range-thumb]:cursor-pointer"
                />
              </div>
              <input
                type="number"
                min="32"
                max="500"
                value={sizeNavbar}
                onChange={(e) => setSizeNavbar(Number(e.target.value))}
                className="w-20 px-3 py-2 border border-slate-300 rounded-lg text-center font-semibold text-slate-800 bg-white"
              />
            </div>
            <p className="text-xs text-slate-400 mt-1">Dimensione del logo nella barra di navigazione superiore</p>
          </div>

          {/* Footer Size */}
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">
              Logo Footer - px
            </label>
            <div className="flex items-center gap-4">
              <div className="flex-1 relative">
                <input
                  type="range"
                  min="32"
                  max="500"
                  value={sizeFooter}
                  onChange={(e) => setSizeFooter(Number(e.target.value))}
                  className="w-full h-3 bg-gradient-to-r from-slate-200 to-slate-300 rounded-full appearance-none cursor-pointer
                    [&::-webkit-slider-thumb]:appearance-none
                    [&::-webkit-slider-thumb]:w-6
                    [&::-webkit-slider-thumb]:h-6
                    [&::-webkit-slider-thumb]:rounded-full
                    [&::-webkit-slider-thumb]:bg-gradient-to-br
                    [&::-webkit-slider-thumb]:from-amber-400
                    [&::-webkit-slider-thumb]:to-orange-500
                    [&::-webkit-slider-thumb]:shadow-lg
                    [&::-webkit-slider-thumb]:shadow-amber-500/30
                    [&::-webkit-slider-thumb]:cursor-pointer
                    [&::-webkit-slider-thumb]:transition-transform
                    [&::-webkit-slider-thumb]:hover:scale-110
                    [&::-webkit-slider-thumb]:border-2
                    [&::-webkit-slider-thumb]:border-white
                    [&::-moz-range-thumb]:w-6
                    [&::-moz-range-thumb]:h-6
                    [&::-moz-range-thumb]:rounded-full
                    [&::-moz-range-thumb]:bg-gradient-to-br
                    [&::-moz-range-thumb]:from-amber-400
                    [&::-moz-range-thumb]:to-orange-500
                    [&::-moz-range-thumb]:shadow-lg
                    [&::-moz-range-thumb]:border-2
                    [&::-moz-range-thumb]:border-white
                    [&::-moz-range-thumb]:cursor-pointer"
                />
              </div>
              <input
                type="number"
                min="32"
                max="500"
                value={sizeFooter}
                onChange={(e) => setSizeFooter(Number(e.target.value))}
                className="w-20 px-3 py-2 border border-slate-300 rounded-lg text-center font-semibold text-slate-800 bg-white"
              />
            </div>
            <p className="text-xs text-slate-400 mt-1">Dimensione del logo nel footer in basso</p>
          </div>
        </div>

        {/* Preview */}
        <div className="mt-6 p-4 bg-slate-100 rounded-xl">
          <p className="text-sm text-slate-500 mb-3">Anteprima dimensioni:</p>
          <div className="flex items-center gap-8">
            <div className="text-center">
              <div 
                className="rounded-xl overflow-hidden border-2 border-amber-500 bg-gradient-to-br from-amber-400 via-orange-500 to-amber-600 mx-auto"
                style={{ width: sizeNavbar, height: sizeNavbar }}
              >
                {logoUrl && (
                  <Image
                    src={logoUrl}
                    alt="Preview Navbar"
                    width={sizeNavbar}
                    height={sizeNavbar}
                    className="w-full h-full object-cover"
                    unoptimized
                  />
                )}
              </div>
              <p className="text-xs text-slate-500 mt-1">Header ({sizeNavbar}px)</p>
            </div>
            <div className="text-center">
              <div 
                className="rounded-xl overflow-hidden border-2 border-amber-500 bg-gradient-to-br from-amber-400 via-orange-500 to-amber-600 mx-auto"
                style={{ width: sizeFooter, height: sizeFooter }}
              >
                {logoUrl && (
                  <Image
                    src={logoUrl}
                    alt="Preview Footer"
                    width={sizeFooter}
                    height={sizeFooter}
                    className="w-full h-full object-cover"
                    unoptimized
                  />
                )}
              </div>
              <p className="text-xs text-slate-500 mt-1">Footer ({sizeFooter}px)</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        {hasChanges && (
          <div className="flex gap-4 mt-6">
            <button
              onClick={handleSaveSize}
              disabled={savingSize}
              className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-2 rounded-xl font-semibold hover:from-green-600 hover:to-emerald-600 transition-all disabled:opacity-50 flex items-center gap-2"
            >
              {savingSize ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Salvataggio...
                </>
              ) : (
                <>✓ Invia</>
              )}
            </button>
            <button
              onClick={handleCancelSize}
              className="bg-slate-500 text-white px-6 py-2 rounded-xl font-semibold hover:bg-slate-600 transition-all"
            >
              ✕ Annulla modifica
            </button>
          </div>
        )}

        {sizeMessage && (
          <p className={`mt-4 text-lg font-medium ${sizeMessage.includes('✅') ? 'text-green-600' : 'text-red-600'}`}>
            {sizeMessage}
          </p>
        )}
      </div>
    </div>
  );
}

// Hero Content Manager Component
function HeroContentManager() {
  const [titolo, setTitolo] = useState('');
  const [descrizione, setDescrizione] = useState('');
  const [originalTitolo, setOriginalTitolo] = useState('');
  const [originalDescrizione, setOriginalDescrizione] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadHeroContent();
  }, []);

  const loadHeroContent = async () => {
    try {
      const res = await fetch('/api/admin/hero');
      if (res.ok) {
        const data = await res.json();
        setTitolo(data.titolo || '');
        setDescrizione(data.descrizione || '');
        setOriginalTitolo(data.titolo || '');
        setOriginalDescrizione(data.descrizione || '');
      }
    } catch (error) {
      console.error('Errore caricamento hero content:', error);
    }
    setLoading(false);
  };

  const hasChanges = titolo !== originalTitolo || descrizione !== originalDescrizione;

  const handleSave = async () => {
    setSaving(true);
    setMessage('');
    try {
      const res = await fetch('/api/admin/hero', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ titolo, descrizione }),
      });

      if (res.ok) {
        setMessage('✅ Contenuto salvato con successo!');
        setOriginalTitolo(titolo);
        setOriginalDescrizione(descrizione);
      } else {
        setMessage('❌ Errore durante il salvataggio');
      }
    } catch (error) {
      console.error('Errore salvataggio:', error);
      setMessage('❌ Errore durante il salvataggio');
    }
    setSaving(false);
  };

  const handleCancel = () => {
    setTitolo(originalTitolo);
    setDescrizione(originalDescrizione);
    setMessage('');
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto"></div>
        <p className="mt-4 text-slate-600">Caricamento...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-3xl">🏠</span>
        <h2 className="text-2xl font-bold text-slate-800">Hero Content</h2>
      </div>
      
      <p className="text-slate-600 mb-6">
        Modifica il titolo e la descrizione che appaiono nella sezione iniziale della homepage.
      </p>

      <div className="bg-white/50 rounded-2xl p-6 space-y-6">
        {/* Titolo */}
        <div>
          <label className="block text-slate-700 font-semibold mb-2">
            Titolo
          </label>
          <input
            type="text"
            value={titolo}
            onChange={(e) => setTitolo(e.target.value)}
            placeholder="Es: Full Stack Developer & IT Specialist"
            className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-amber-500 focus:ring-0 transition-colors text-slate-800 text-lg"
          />
        </div>

        {/* Descrizione */}
        <div>
          <label className="block text-slate-700 font-semibold mb-2">
            Descrizione
          </label>
          <textarea
            value={descrizione}
            onChange={(e) => setDescrizione(e.target.value)}
            rows={5}
            placeholder="Inserisci una descrizione accattivante..."
            className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-amber-500 focus:ring-0 transition-colors text-slate-800 resize-none"
          />
          <p className="text-sm text-slate-500 mt-1">
            {descrizione.length} caratteri
          </p>
        </div>

        {/* Preview */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 mt-6">
          <p className="text-amber-400 text-sm font-medium mb-2 uppercase tracking-wider">Anteprima</p>
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            {titolo || 'Titolo non impostato'}
          </h3>
          <p className="text-gray-300 leading-relaxed">
            {descrizione || 'Descrizione non impostata'}
          </p>
        </div>

        {/* Action Buttons */}
        {hasChanges && (
          <div className="flex gap-4 mt-6">
            <button
              onClick={handleSave}
              disabled={saving}
              className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-green-600 hover:to-emerald-600 transition-all disabled:opacity-50 flex items-center gap-2"
            >
              {saving ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Salvataggio...
                </>
              ) : (
                <>✓ Salva modifiche</>
              )}
            </button>
            <button
              onClick={handleCancel}
              className="bg-slate-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-slate-600 transition-all"
            >
              ✕ Annulla
            </button>
          </div>
        )}

        {message && (
          <p className={`mt-4 text-lg font-medium ${message.includes('✅') ? 'text-green-600' : 'text-red-600'}`}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
