import Link from 'next/link';

export default function HomePage() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #FAF7F2 0%, #F0E9DC 100%)',
      fontFamily: '"DM Sans", system-ui, sans-serif',
      color: '#1A1A1A',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
    }}>
      <div style={{ maxWidth: '640px', textAlign: 'center' }}>
        <div style={{ fontSize: '72px', marginBottom: '16px' }}>🍲</div>
        <h1 style={{ fontFamily: 'Fraunces, serif', fontSize: '48px', fontWeight: 500, fontStyle: 'italic', marginBottom: '16px' }}>
          Måltider & Marked
        </h1>
        <p style={{ fontSize: '18px', color: '#6B6B6B', lineHeight: 1.6, marginBottom: '32px' }}>
          Ugentlige aftensmad-planer med økologiske råvarer, rester-dage og indkøbsliste på budget.
        </p>

        <Link href="/uge" style={{
          display: 'inline-block',
          padding: '16px 28px',
          background: '#1A1A1A',
          color: '#FAF7F2',
          borderRadius: '12px',
          textDecoration: 'none',
          fontWeight: 600,
          fontSize: '15px',
        }}>
          Se denne uges plan →
        </Link>

        <div style={{
          marginTop: '48px',
          padding: '24px',
          background: '#FFF',
          borderRadius: '20px',
          border: '1px solid rgba(0,0,0,0.05)',
          textAlign: 'left',
        }}>
          <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: '18px', fontWeight: 500, fontStyle: 'italic', marginBottom: '12px' }}>
            Sådan virker det
          </h3>
          <ul style={{ listStyle: 'none', padding: 0, fontSize: '14px', color: '#4A4A4A', lineHeight: 1.8 }}>
            <li>📧 Hver torsdag kl. 07 får du en mail med link til ugens plan</li>
            <li>👀 7 dage, men kun 5-6 madlavningsdage (1-2 rester-dage ♻️)</li>
            <li>⭐ 1 favoritret per uge, der roteres</li>
            <li>🔍 Hver ret har link til opskrifter på danske kvalitetssider</li>
            <li>🛒 Indkøbsliste klar til REMA 1000 eller Netto i weekenden</li>
            <li>💸 Links til eTilbudsavis på dyre ingredienser</li>
          </ul>
        </div>

        <p style={{ marginTop: '24px', fontSize: '12px', color: '#999' }}>
          Budget: ca. 800 kr/uge · 3-4 personer · Økologisk
        </p>
      </div>
    </div>
  );
}
