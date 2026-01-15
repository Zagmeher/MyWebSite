import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy - Angelo Iandolo',
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen pt-24 pb-12 bg-cyan-100">
      <div className="max-w-4xl mx-auto px-4">
        <article className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-3xl shadow-xl p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-bold text-amber-600 text-center mb-8">
            Privacy Policy
          </h1>

          <div className="prose prose-slate max-w-none">
            <section className="mb-8">
              <h2 className="text-xl font-bold text-amber-700 mb-4">
                1. Titolare del Trattamento
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Il titolare del trattamento dei dati personali è Angelo Iandolo, contattabile
                all&apos;indirizzo email: info@angeloiandolo.it
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-amber-700 mb-4">
                2. Dati Raccolti
              </h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Il sito raccoglie i seguenti dati personali forniti volontariamente
                dall&apos;utente tramite il modulo di contatto:
              </p>
              <ul className="list-disc pl-6 text-slate-700 space-y-2">
                <li>Nome</li>
                <li>Indirizzo email</li>
                <li>Contenuto del messaggio</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-amber-700 mb-4">
                3. Finalità del Trattamento
              </h2>
              <p className="text-slate-700 leading-relaxed">
                I dati raccolti sono utilizzati esclusivamente per rispondere alle richieste
                di contatto inviate dagli utenti e non verranno ceduti a terzi.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-amber-700 mb-4">
                4. Conservazione dei Dati
              </h2>
              <p className="text-slate-700 leading-relaxed">
                I dati personali saranno conservati per il tempo strettamente necessario
                a rispondere alle richieste ricevute e successivamente eliminati.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-amber-700 mb-4">
                5. Diritti dell&apos;Interessato
              </h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                L&apos;utente ha diritto di:
              </p>
              <ul className="list-disc pl-6 text-slate-700 space-y-2">
                <li>Accedere ai propri dati personali</li>
                <li>Richiederne la rettifica o la cancellazione</li>
                <li>Opporsi al trattamento</li>
                <li>Richiedere la limitazione del trattamento</li>
              </ul>
              <p className="text-slate-700 leading-relaxed mt-4">
                Per esercitare questi diritti, contattare: info@angeloiandolo.it
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-amber-700 mb-4">
                6. Cookie
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Questo sito utilizza solo cookie tecnici necessari al funzionamento
                e non effettua profilazione degli utenti.
              </p>
            </section>

            <div className="bg-amber-100 border-l-4 border-amber-500 p-4 rounded-lg mt-8">
              <p className="text-amber-800 text-sm">
                Ultimo aggiornamento: {new Date().toLocaleDateString('it-IT')}
              </p>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
