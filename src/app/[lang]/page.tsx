'use client';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Car, ShieldCheck, Star, Wrench } from 'lucide-react';

const FeaturedCarCard = ({ name, price, imageUrl }: { name: string; price: string; imageUrl: string }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
    <Image src={imageUrl} alt={name} width={400} height={300} className="w-full h-48 object-cover" />
    <div className="p-6">
      <h3 className="text-xl font-bold text-gray-800">{name}</h3>
      <p className="mt-2 text-lg text-blue-600 font-semibold">{price}</p>
      <a href="#" className="mt-4 inline-block text-white bg-blue-600 hover:bg-blue-700 rounded-full px-6 py-2 transition-colors">
        Details
      </a>
    </div>
  </div>
);

const PromiseCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => (
  <div className="bg-white p-6 rounded-lg shadow-md text-center">
    <div className="flex justify-center mb-4">{icon}</div>
    <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
    <p className="mt-2 text-gray-600">{description}</p>
  </div>
);

const TestimonialCard = ({ quote, author, role }: { quote: string; author: string; role: string }) => (
  <div className="bg-gray-50 p-8 rounded-lg shadow-sm">
    <div className="flex items-center mb-4">
      {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />)}
    </div>
    <p className="text-gray-600 italic">"{quote}"</p>
    <p className="mt-4 font-semibold text-gray-800">- {author}</p>
    <p className="text-sm text-gray-500">{role}</p>
  </div>
);

export default function Home() {
  const t = useTranslations('');

  const featuredCars = [
    { name: 'Volkswagen Golf VIII', price: '€ 28.500', imageUrl: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=2070&auto=format&fit=crop' },
    { name: 'BMW 3 Serie', price: '€ 35.000', imageUrl: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1974&auto=format&fit=crop' },
    { name: 'Audi A4', price: '€ 32.750', imageUrl: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1964&auto=format&fit=crop' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                  <span className="block xl:inline">{t('Hero.title')}</span>
                </h1>
                <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  {t('Hero.subtitle')}
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                  <div className="rounded-md shadow">
                    <a href="#" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10">
                      {t('Hero.cta')}
                    </a>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
          <Image 
            className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full" 
            src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2070&auto=format&fit=crop" 
            alt="Gele sportauto" 
            width={2070}
            height={1380}
            priority
          />
        </div>
      </section>

      {/* Featured Cars Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">{t('FeaturedCars.title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCars.map(car => <FeaturedCarCard key={car.name} {...car} />)}
          </div>
        </div>
      </section>

      {/* Promises Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">{t('Promises.title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <PromiseCard icon={<ShieldCheck className="h-12 w-12 text-blue-600" />} title={t('Promises.quality_title')} description={t('Promises.quality_desc')} />
            <PromiseCard icon={<Wrench className="h-12 w-12 text-blue-600" />} title={t('Promises.service_title')} description={t('Promises.service_desc')} />
            <PromiseCard icon={<Car className="h-12 w-12 text-blue-600" />} title={t('Promises.trade_in_title')} description={t('Promises.trade_in_desc')} />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">{t('Testimonials.title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <TestimonialCard quote={t('Testimonials.quote1')} author="Familie de Vries" role={t('Testimonials.role1')} />
            <TestimonialCard quote={t('Testimonials.quote2')} author="Mark Jansen" role={t('Testimonials.role2')} />
            <TestimonialCard quote={t('Testimonials.quote3')} author="Sophie Bakker" role={t('Testimonials.role3')} />
          </div>
        </div>
      </section>
    </div>
  );
}
