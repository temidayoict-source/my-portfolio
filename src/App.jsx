import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import ProjectCard from './components/ProjectCard';
import Footer from './components/Footer';

function App() {
  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif', margin: 0, padding: 0, backgroundColor: '#ffffff' }}>
      <Navbar />
      <Hero />
      <Skills />
      
      {/* Projects Section */}
      <div style={{ padding: '40px 20px', maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', color: '#0f172a', fontSize: '2rem', marginBottom: '30px' }}>Featured Work</h2>
        
        <ProjectCard 
          title="Sales Performance Dashboard" 
          description="Cleaned raw sales data and built an interactive dashboard with pivot tables to visualize quarterly trends." 
          techStack="Excel"
          imageUrl="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop"
          repoLink="https://github.com/your-username/excel-sales-dashboard"
        />
        
        <ProjectCard 
          title="Customer Demographics Analysis" 
          description="Cleaned and manipulated large datasets to find correlations in customer purchasing behavior." 
          techStack="Python, Pandas, NumPy"
          imageUrl="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop"
          repoLink="https://github.com/your-username/customer-analysis"
        />
      </div>

      <Footer />
    </div>
  );
}

export default App;