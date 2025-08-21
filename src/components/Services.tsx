import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Church, Heart, Car, TreePine, Egg, PartyPopper } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Church,
      title: 'Dekoracje kościołów',
      description: 'Profesjonalne dekoracje na śluby i komunie święte',
      features: ['Ołtarz', 'Nawy boczne', 'Wejście główne', 'Ławki']
    },
    {
      icon: Heart,
      title: 'Wiązanki ślubne',
      description: 'Unikalne bukiety i dekoracje dla młodej pary',
      features: ['Bukiet panny młodej', 'Butonierka', 'Bransoletki', 'Spinki do włosów']
    },
    {
      icon: Car,
      title: 'Dekoracje samochodów',
      description: 'Eleganckie ozdoby na samochody ślubne',
      features: ['Kompozycje na maskę', 'Dekoracje boczne', 'Wstążki', 'Kwiaty na klamki']
    },
    {
      icon: PartyPopper,
      title: 'Sale weselne',
      description: 'Kompleksowe dekoracje sal weselnych',
      features: ['Centerpieces', 'Dekoracje ściany', 'Oświetlenie', 'Wejście do sali']
    },
    {
      icon: TreePine,
      title: 'Stroiki świąteczne',
      description: 'Bożonarodzeniowe kompozycje na cały sezon',
      features: ['Wieńce adwentowe', 'Stroiki stołowe', 'Dekoracje okien', 'Kompozycje na grób']
    },
    {
      icon: Egg,
      title: 'Dekoracje wielkanocne',
      description: 'Wiosenne kompozycje na święta wielkanocne',
      features: ['Stroiki wielkanocne', 'Kompozycje z jajkami', 'Palmy wielkanocne', 'Dekoracje domu']
    }
  ];

  return (
    <section id="uslugi" className="py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nasze usługi
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Oferujemy szeroki zakres usług florystycznych, dostosowanych do każdej okazji i potrzeb naszych klientów.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 h-full hover:shadow-lg transition-shadow">
                <service.icon className="h-12 w-12 text-rose-600 mb-4" />
                <h3 className="font-semibold text-xl mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-1">
                  {service.features.map((feature) => (
                    <li key={feature} className="text-sm text-gray-500 flex items-center">
                      <span className="w-1.5 h-1.5 bg-rose-600 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
