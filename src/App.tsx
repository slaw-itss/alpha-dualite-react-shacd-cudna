import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import About from './components/About';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ImageModal from './components/ImageModal';

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
}

function App() {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-green-50">
      <Header />
      <Hero />
      <About />
      <Gallery onImageClick={setSelectedImage} />
      <Services />
      <Testimonials />
      <Contact />
      <Footer />
      
      {selectedImage && (
        <ImageModal 
          image={selectedImage} 
          onClose={() => setSelectedImage(null)} 
        />
      )}
    </div>
  );
}

export default App;
