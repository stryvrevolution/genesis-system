import { supabase } from '@/lib/supabase';

export default async function TestPage() {
  const { data, error } = await supabase
    .from('ipt_calculator_results')
    .select('*')
    .limit(1);

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
        🧪 Test Supabase Connection
      </h1>
      
      {error ? (
        <div>
          <p style={{ color: 'red', fontSize: '1.2rem', fontWeight: 'bold' }}>
            ❌ Erreur de connexion
          </p>
          <pre style={{ 
            background: '#fee', 
            padding: '1rem', 
            borderRadius: '8px',
            overflow: 'auto'
          }}>
            {error.message}
          </pre>
        </div>
      ) : (
        <div>
          <p style={{ color: 'green', fontSize: '1.2rem', fontWeight: 'bold' }}>
            ✅ Connexion Supabase réussie !
          </p>
          <p style={{ marginTop: '1rem' }}>
            Nombre de résultats dans la table: <strong>{data?.length || 0}</strong>
          </p>
          <pre style={{ 
            background: '#efe', 
            padding: '1rem', 
            borderRadius: '8px',
            marginTop: '1rem',
            overflow: 'auto'
          }}>
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>
      )}

      <hr style={{ margin: '2rem 0' }} />
      
      <div style={{ fontSize: '0.9rem', color: '#666' }}>
        <p><strong>Database configurée:</strong></p>
        <ul>
          <li>✅ Table: ipt_calculator_results</li>
          <li>✅ Table: assessments</li>
          <li>✅ Table: assessment_brakes</li>
          <li>✅ Table: analysis_log</li>
          <li>✅ Table: email_deliveries</li>
        </ul>
      </div>
    </div>
  );
}