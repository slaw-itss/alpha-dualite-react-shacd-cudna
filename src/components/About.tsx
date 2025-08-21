import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Flower, Heart, Star, Gift } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Flower,
      title: 'Profesjonalizm',
      description: 'Wieloletnie doświadczenie w branży florystycznej'
    },
    {
      icon: Heart,
      title: 'Pasja',
      description: 'Każda dekoracja tworzona jest z miłością i zaangażowaniem'
    },
    {
      icon: Star,
      title: 'Jakość',
      description: 'Używamy tylko najświeższych kwiatów najwyższej jakości'
    },
    {
      icon: Gift,
      title: 'Indywidualne podejście',
      description: 'Każdy projekt dostosowujemy do Twoich marzeń'
    }
  ];

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            O nas
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Jesteśmy zespołem pasjonatów, którzy od wielu lat tworzą magiczne dekoracje florystyczne. 
            Specjalizujemy się w dekoracjach ślubnych, komunijnych oraz okolicznościowych, dbając o każdy szczegół, 
            aby Twój wyjątkowy dzień był jeszcze piękniejszy.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 text-center h-full hover:shadow-lg transition-shadow">
                <feature.icon className="h-12 w-12 text-rose-600 mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
