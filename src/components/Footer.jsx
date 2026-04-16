export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#0f172a', color: 'white', textAlign: 'center', padding: '40px 20px', marginTop: '60px' }}>
      <p style={{ margin: '0 0 15px 0', fontSize: '1.1rem' }}>Let's connect and talk data.</p>
      <div>
        <a href="mailto:your.email@example.com" style={{ color: '#38bdf8', textDecoration: 'none', margin: '0 15px', fontWeight: 'bold' }}>Email Me</a>
        <a href="https://github.com/your-username" style={{ color: '#38bdf8', textDecoration: 'none', margin: '0 15px', fontWeight: 'bold' }}>GitHub</a>
      </div>
    </footer>
  );
}