'use client';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { ShieldCheck, Eye, Heart } from 'lucide-react';

const ValueCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => (
  <div className="bg-white p-6 rounded-lg shadow-md text-center transform hover:scale-105 transition-transform duration-300">
    <div className="flex justify-center mb-4">{icon}</div>
    <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
    <p className="mt-2 text-gray-600">{description}</p>
  </div>
);

const OverOnsPage = () => {
  const t = useTranslations('About');

  return (
    <div className="bg-gray-50">
      {/* Header Section */}
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">{t('title')}</h1>
        <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
          {t('intro')}
        </p>
      </div>

      {/* Team Section */}
      <div className="container mx-auto px-4 pb-16">
        <div className="flex flex-col md:flex-row items-center bg-white rounded-lg shadow-xl overflow-hidden">
          <div className="w-full md:w-1/2">
            <Image 
              src="https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=2070&auto=format&fit=crop"
              alt={t('team_image_alt')}
              width={800}
              height={600}
              className="object-cover w-full h-full"
            />
          </div>
          <div className="w-full md:w-1/2 p-8 md:p-12">
            <h2 className="text-3xl font-bold text-gray-800">{t('team_title')}</h2>
            <p className="mt-4 text-gray-600">
              {t('team_content')}
            </p>
          </div>
        </div>
      </div>

      {/* Mission and Vision Section */}
      <div className="bg-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-12">{t('values_title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ValueCard 
              icon={<ShieldCheck className="h-12 w-12 text-blue-600" />} 
              title={t('value1_title')}
              description={t('value1_desc')}
            />
            <ValueCard 
              icon={<Eye className="h-12 w-12 text-blue-600" />} 
              title={t('value2_title')}
              description={t('value2_desc')}
            />
            <ValueCard 
              icon={<Heart className="h-12 w-12 text-blue-600" />} 
              title={t('value3_title')}
              description={t('value3_desc')}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverOnsPage;
