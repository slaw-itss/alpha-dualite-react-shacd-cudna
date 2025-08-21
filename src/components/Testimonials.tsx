import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Anna i Michał Kowalski',
      event: 'Ślub 2024',
      rating: 5,
      text: 'Dekoracje były absolutnie przepiękne! Każdy szczegół był dopracowany do perfekcji. Goście do dziś wspominają, jak magicznie wyglądał nasz kościół.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face'
    },
    {
      name: 'Katarzyna Nowak',
      event: 'Komunia Święta 2024',
      rating: 5,
      text: 'Profesjonalne podejście i piękne kompozycje. Wszystko było wykonane terminowo i zgodnie z naszymi oczekiwaniami. Polecam z całego serca!',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
    },
    {
      name: 'Tomasz i Agnieszka Wiśniewscy',
      event: 'Ślub 2023',
      rating: 5,
      text: 'Cudna&Śmietanowska to prawdziwi artyści! Nasze marzenia zostały przeniesione w rzeczywistość. Dziękujemy za ten magiczny dzień.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
    },
    {
      name: 'Maria Jankowska',
      event: 'Dekoracje świąteczne 2023',
      rating: 5,
      text: 'Co roku zamawiam u państwa stroiki bożonarodzeniowe. Zawsze są świeże, piękne i długo się trzymają. Serdecznie polecam!',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=face'
    },
    {
      name: 'Paweł i Monika Zielińscy',
      event: 'Ślub 2023',
      rating: 5,
      text: 'Indywidualne podejście do klienta i kreatywność to największe atuty tej firmy. Dekoracje były dokładnie takie, jakie sobie wymarzyliśmy.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
    },
    {
      name: 'Joanna Kowalczyk',
      event: 'Komunia Święta 2024',
      rating: 5,
      text: 'Fantastyczna jakość kwiatów i wykonania. Wszystko było perfekcyjnie zorganizowane. Na pewno skorzystamy z usług ponownie!',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face'
    }
  ];

  return (
    <section id="opinie" className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Opinie naszych klientów
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Najważniejsza dla nas jest satysfakcja naszych klientów. Przeczytaj, co mówią o naszych usługach.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 h-full hover:shadow-lg transition-shadow">
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.event}</p>
                  </div>
                </div>
                
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <div className="relative">
                  <Quote className="h-6 w-6 text-rose-200 absolute -top-2 -left-2" />
                  <p className="text-gray-600 italic pl-4">{testimonial.text}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
