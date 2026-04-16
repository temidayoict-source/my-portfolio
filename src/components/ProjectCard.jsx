export default function ProjectCard({ title, description, techStack, imageUrl, repoLink }) {
  return (
    <div style={{ border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden', margin: '20px 0', backgroundColor: 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
      {/* Image Section */}
      <img src={imageUrl} alt={title} style={{ width: '100%', height: '250px', objectFit: 'cover' }} />
      
      {/* Content Section */}
      <div style={{ padding: '25px' }}>
        <h3 style={{ margin: '0 0 10px 0', color: '#0f172a', fontSize: '1.5rem' }}>{title}</h3>
        <p style={{ color: '#475569', lineHeight: '1.6' }}>{description}</p>
        <div style={{ margin: '15px 0', fontWeight: 'bold', color: '#334155' }}>Tools: {techStack}</div>
        
        {/* GitHub Button */}
        <a href={repoLink} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', backgroundColor: '#0f172a', color: 'white', padding: '10px 20px', textDecoration: 'none', borderRadius: '6px', marginTop: '10px' }}>
          View on GitHub
        </a>
      </div>
    </div>
  );
}