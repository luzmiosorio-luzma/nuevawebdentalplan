import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Moments from '@/components/Moments';
import ThemeBlocks from '@/components/ThemeBlocks';
import ForWhom from '@/components/ForWhom';
import Testimonials from '@/components/Testimonials';
import Blog from '@/components/Blog';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-bone-100">
      <Header />
      <main>
        <Hero />
        <Moments />
        <ThemeBlocks />
        <ForWhom />
        <Testimonials />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
