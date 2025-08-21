import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryImage } from '../App';

interface GalleryProps {
  onImageClick: (image: GalleryImage) => void;
}

const Gallery = ({ onImageClick }: GalleryProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const categories = [
    {
      id: 'sluby-kosciol',
      title: 'Dekoracje kościoła na ślub',
      mainImage: 'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=600&h=400&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1518756131217-31eb79b20e8f?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&h=600&fit=crop'
      ]
    },
    {
      id: 'komunie-kosciol',
      title: 'Dekoracje kościoła na komunię',
      mainImage: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=600&h=400&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1588001197370-5a6eb9d66820?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1521543907906-0dcd6e1ba4a6?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1582734093360-fb67d7f6b5dd?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1515263487990-61b07816b5a3?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1606376867550-8d2ebc66a1e7?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1492196209906-2695478da023?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1517253941980-7018c4b1d4cd?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=800&h=600&fit=crop'
      ]
    },
    {
      id: 'wiazanki-slubne',
      title: 'Wiązanki ślubne',
      mainImage: 'https://images.unsplash.com/photo-1532633024379-a1e4f9b19e98?w=600&h=400&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1532633024379-a1e4f9b19e98?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1520442255344-977531b89940?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1503652601-557d07733ddc?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1514486812251-cfe717e0f8e1?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1522336572468-97b06e8ef143?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1564482037090-9e9c3fe60f9b?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1593642532744-d377ab507dc8?w=800&h=600&fit=crop'
      ]
    },
    {
      id: 'samochod-slub',
      title: 'Dekoracje samochodu na ślub',
      mainImage: 'https://images.unsplash.com/photo-1471479917193-f00955256257?w=600&h=400&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1471479917193-f00955256257?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1525908198278-4d56e6b95ce8?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1559856192-10e4b06df6f6?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1549417229-aa67d3263c09?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1580900931033-9b1511598e65?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1542319630-f8c18b8d2d9e?w=800&h=600&fit=crop'
      ]
    },
    {
      id: 'sale-weselne',
      title: 'Dekoracje sali weselnej',
      mainImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1464207687429-7505649dae38?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1525508119028-ed4c629a60a3?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1546481814-a5cd8c5b1137?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1464198786576-caed7d95f7b3?w=800&h=600&fit=crop'
      ]
    },
    {
      id: 'boze-narodzenie',
      title: 'Stroiki bożonarodzeniowe',
      mainImage: 'https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=600&h=400&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1544037530-6e5b0b5ec0a7?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1544716278-e513176f20a5?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1542816417-0983c9c9ad53?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1480866652595-7de4cdd40ed8?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1545048702-79362596cdc9?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1576319155264-99536e0be1ee?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1574273648381-86ad7c1a90b9?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1574273651019-349163ec6e8d?w=800&h=600&fit=crop'
      ]
    },
    {
      id: 'wielkanoc',
      title: 'Stroiki wielkanocne',
      mainImage: 'https://images.unsplash.com/photo-1585904834295-38cb7004b6a5?w=600&h=400&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1585904834295-38cb7004b6a5?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1647095651444-12e9e8e1b653?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1616698539195-10a8bbac6b2b?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1615883936271-db06e5e8e49b?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1616698525057-f9adabdc40b5?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1585904883945-1da5c9ba9e4e?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1573049230556-b6c4f0c6e66a?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&h=600&fit=crop'
      ]
    }
  ];

  const nextImage = () => {
    if (selectedCategory) {
      const category = categories.find(c => c.id === selectedCategory);
      if (category) {
        setCurrentImageIndex((prev) => (prev + 1) % category.images.length);
      }
    }
  };

  const prevImage = () => {
    if (selectedCategory) {
      const category = categories.find(c => c.id === selectedCategory);
      if (category) {
        setCurrentImageIndex((prev) => prev === 0 ? category.images.length - 1 : prev - 1);
      }
    }
  };

  const handleCategoryClick = (categoryId: string) => {
    if (selectedCategory === categoryId) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(categoryId);
      setCurrentImageIndex(0);
    }
  };

  const selectedCategoryData = categories.find(c => c.id === selectedCategory);

  return (
    <section id="galeria" className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nasza galeria
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Odkryj nasze piękne realizacje. Kliknij na kategorię, aby zobaczyć więcej zdjęć.
          </p>
        </motion.div>

        {!selectedCategory ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card 
                  className="overflow-hidden cursor-pointer group hover:shadow-xl transition-all duration-300"
                  onClick={() => handleCategoryClick(category.id)}
                >
                  <div className="relative">
                    <img
                      src={category.mainImage}
                      alt={category.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-all duration-300" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <Badge className="bg-white/90 text-gray-900 mb-2">
                        {category.images.length} zdjęć
                      </Badge>
                      <h3 className="text-white font-semibold text-lg">
                        {category.title}
                      </h3>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold text-gray-900">
                  {selectedCategoryData?.title}
                </h3>
                <button
                  onClick={() => setSelectedCategory(null)}
                  className="flex items-center text-gray-600 hover:text-gray-900"
                >
                  <X className="h-5 w-5 mr-2" />
                  Zamknij galerię
                </button>
              </div>

              <div className="relative">
                <div className="relative aspect-[16/9] bg-gray-200 rounded-lg overflow-hidden">
                  <img
                    src={selectedCategoryData?.images[currentImageIndex]}
                    alt={`${selectedCategoryData?.title} - zdjęcie ${currentImageIndex + 1}`}
                    className="w-full h-full object-cover cursor-pointer"
                    onClick={() => {
                      if (selectedCategoryData) {
                        onImageClick({
                          id: `${selectedCategory}-${currentImageIndex}`,
                          src: selectedCategoryData.images[currentImageIndex],
                          alt: `${selectedCategoryData.title} - zdjęcie ${currentImageIndex + 1}`,
                          category: selectedCategoryData.title
                        });
                      }
                    }}
                  />
                  
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 transition-colors"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 transition-colors"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </div>

                <div className="flex justify-center mt-4 space-x-2">
                  {selectedCategoryData?.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-3 h-3 rounded-full transition-colors ${
                        index === currentImageIndex ? 'bg-rose-600' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mt-6">
                  {selectedCategoryData?.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`aspect-square rounded-lg overflow-hidden ${
                        index === currentImageIndex ? 'ring-2 ring-rose-600' : ''
                      }`}
                    >
                      <img
                        src={image}
                        alt={`Miniatura ${index + 1}`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
};

export default Gallery;
