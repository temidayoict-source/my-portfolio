export default function Skills() {
  const skills = ['Excel', 'Python', 'Pandas', 'NumPy', 'Data Visualization', 'React'];
  
  return (
    <div style={{ padding: '40px 20px', textAlign: 'center' }}>
      <h2 style={{ color: '#334155', marginBottom: '20px' }}>My Toolkit</h2>
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '10px', maxWidth: '600px', margin: '0 auto' }}>
        {skills.map(skill => (
          <span key={skill} style={{ backgroundColor: '#e2e8f0', color: '#0f172a', padding: '8px 16px', borderRadius: '20px', fontWeight: '500' }}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}