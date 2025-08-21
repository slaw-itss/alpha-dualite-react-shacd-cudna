import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: 'Telefon',
      details: ['+48 123 456 789', '+48 987 654 321'],
      action: 'tel:+48123456789'
    },
    {
      icon: Mail,
      title: 'E-mail',
      details: ['kontakt@cudna-smietanowska.pl', 'zamowienia@cudna-smietanowska.pl'],
      action: 'mailto:kontakt@cudna-smietanowska.pl'
    },
    {
      icon: MapPin,
      title: 'Adres',
      details: ['ul. Kwiatowa 15', '00-001 Warszawa'],
      action: 'https://maps.google.com'
    },
    {
      icon: Clock,
      title: 'Godziny otwarcia',
      details: ['Pn-Pt: 8:00 - 18:00', 'Sb: 9:00 - 15:00', 'Nd: zamknięte']
    }
  ];

  return (
    <section id="kontakt" className="py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Skontaktuj się z nami
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Masz pytania dotyczące naszych usług? Chcesz umówić się na konsultację? 
            Skontaktuj się z nami już dziś!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Informacje kontaktowe
            </h3>
            
            {contactInfo.map((info, index) => (
              <Card key={info.title} className="p-6">
                <div className="flex items-start space-x-4">
                  <info.icon className="h-6 w-6 text-rose-600 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-2">{info.title}</h4>
                    <div className="space-y-1">
                      {info.details.map((detail, i) => (
                        <p key={i} className="text-gray-600">
                          {info.action && i === 0 ? (
                            <a 
                              href={info.action} 
                              className="hover:text-rose-600 transition-colors"
                            >
                              {detail}
                            </a>
                          ) : (
                            detail
                          )}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Napisz do nas
              </h3>
              
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Imię *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-600 focus:border-transparent"
                      placeholder="Twoje imię"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nazwisko *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-600 focus:border-transparent"
                      placeholder="Twoje nazwisko"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    E-mail *
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-600 focus:border-transparent"
                    placeholder="twoj@email.pl"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Telefon
                  </label>
                  <input
                    type="tel"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-600 focus:border-transparent"
                    placeholder="+48 123 456 789"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rodzaj wydarzenia
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-600 focus:border-transparent">
                    <option value="">Wybierz rodzaj wydarzenia</option>
                    <option value="slub">Ślub</option>
                    <option value="komunia">Komunia Święta</option>
                    <option value="boze-narodzenie">Boże Narodzenie</option>
                    <option value="wielkanoc">Wielkanoc</option>
                    <option value="inne">Inne</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Wiadomość *
                  </label>
                  <textarea
                    required
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-600 focus:border-transparent"
                    placeholder="Opisz swoje potrzeby i oczekiwania..."
                  ></textarea>
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-rose-600 hover:bg-rose-700 text-white"
                  size="lg"
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Wyślij wiadomość
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Card className="p-8 bg-gradient-to-r from-rose-50 to-pink-50">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Gotowi na Twój wyjątkowy dzień?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Umów się na bezpłatną konsultację i pozwól nam stworzyć magiczne dekoracje 
              florystyczne, które sprawią, że Twój dzień będzie niezapomniany.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-rose-600 hover:bg-rose-700 text-white"
                onClick={() => window.open('tel:+48123456789')}
              >
                <Phone className="h-5 w-5 mr-2" />
                Zadzwoń teraz
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-rose-600 text-rose-600 hover:bg-rose-600 hover:text-white"
                onClick={() => window.open('mailto:kontakt@cudna-smietanowska.pl')}
              >
                <Mail className="h-5 w-5 mr-2" />
                Napisz e-mail
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
