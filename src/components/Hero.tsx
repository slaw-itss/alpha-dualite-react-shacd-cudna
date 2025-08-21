import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Heart, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=1920&h=1080&fit=crop')`
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center mb-6">
            <Heart className="h-8 w-8 text-rose-300 mr-3" />
            <Sparkles className="h-6 w-6 text-yellow-300" />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Cudna<span className="text-rose-300">&</span>Śmietanowska
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 leading-relaxed">
            Tworzymy magiczne dekoracje florystyczne, które sprawią, że Twój dzień będzie niezapomniany
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-rose-600 hover:bg-rose-700 text-white px-8 py-3"
              onClick={() => document.getElementById('galeria')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Zobacz naszą galerię
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-gray-900 px-8 py-3"
              onClick={() => document.getElementById('kontakt')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Skontaktuj się z nami
            </Button>
          </div>
        </motion.div>
      </div>
      
      {/* Floating Elements */}
      <motion.div
        className="absolute top-20 left-10 text-white/20"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <Sparkles className="h-12 w-12" />
      </motion.div>
      
      <motion.div
        className="absolute bottom-20 right-10 text-white/20"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <Heart className="h-16 w-16" />
      </motion.div>
    </section>
  );
};

export default Hero;
