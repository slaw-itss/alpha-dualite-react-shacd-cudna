import { Flower2, Heart, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Flower2 className="h-8 w-8 text-rose-400" />
              <span className="text-xl font-bold">
                Cudna<span className="text-rose-400">&</span>Śmietanowska
              </span>
            </div>
            <p className="text-gray-300 mb-4">
              Profesjonalne dekoracje florystyczne na śluby, komunie i inne wyjątkowe okazje. 
              Tworzymy magiczne chwile z pasją i zaangażowaniem.
            </p>
            <div className="flex items-center text-gray-300">
              <Heart className="h-4 w-4 text-rose-400 mr-2" />
              <span className="text-sm">Z miłością od 2015 roku</span>
            </div>
          </div>

          {/* Quick Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Szybki kontakt</h3>
            <div className="space-y-3">
              <div className="flex items-center text-gray-300">
                <Phone className="h-4 w-4 text-rose-400 mr-3" />
                <a href="tel:+48123456789" className="hover:text-white transition-colors">
                  +48 123 456 789
                </a>
              </div>
              <div className="flex items-center text-gray-300">
                <Mail className="h-4 w-4 text-rose-400 mr-3" />
                <a href="mailto:kontakt@cudna-smietanowska.pl" className="hover:text-white transition-colors">
                  kontakt@cudna-smietanowska.pl
                </a>
              </div>
              <div className="flex items-start text-gray-300">
                <MapPin className="h-4 w-4 text-rose-400 mr-3 mt-0.5" />
                <div>
                  <div>ul. Kwiatowa 15</div>
                  <div>00-001 Warszawa</div>
                </div>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Nasze usługi</h3>
            <ul className="space-y-2 text-gray-300">
              <li className="hover:text-white transition-colors cursor-pointer">
                Dekoracje ślubne
              </li>
              <li className="hover:text-white transition-colors cursor-pointer">
                Dekoracje komunijne
              </li>
              <li className="hover:text-white transition-colors cursor-pointer">
                Wiązanki i bukiety
              </li>
              <li className="hover:text-white transition-colors cursor-pointer">
                Stroiki świąteczne
              </li>
              <li className="hover:text-white transition-colors cursor-pointer">
                Dekoracje sal weselnych
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>
            © 2025 Cudna&Śmietanowska. Wszystkie prawa zastrzeżone.
          </p>
          <p className="mt-2 text-sm">
            Stworzone z <Heart className="h-4 w-4 text-rose-400 inline mx-1" /> dla miłośników pięknych kwiatów
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
