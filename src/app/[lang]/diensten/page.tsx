'use client';
import { useTranslations } from 'next-intl';
import { Car, Wrench, Handshake, ShieldCheck, Banknote } from 'lucide-react';
import React from 'react';

const ServiceCard = ({ icon, title, description, cta, href }: { icon: React.ReactNode; title: string; description: string; cta: string; href: string; }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col transform hover:-translate-y-2 transition-transform duration-300">
    <div className="p-8 flex-grow">
      <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-600 mx-auto mb-6">
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-center text-gray-800">{title}</h3>
      <p className="mt-4 text-gray-600 text-center">{description}</p>
    </div>
    <div className="p-6 bg-gray-50 text-center">
      <a href={href} className="inline-block text-white bg-blue-600 hover:bg-blue-700 rounded-full px-8 py-3 font-semibold transition-colors">
        {cta}
      </a>
    </div>
  </div>
);

const DienstenPage = () => {
  const t = useTranslations('Services');

  const services = [
    {
      icon: <Car className="h-8 w-8" />,
      title: t('sell_title'),
      description: t('sell_desc'),
      cta: t('sell_cta'),
      href: '#',
    },
    {
      icon: <Handshake className="h-8 w-8" />,
      title: t('purchase_title'),
      description: t('purchase_desc'),
      cta: t('purchase_cta'),
      href: '#',
    },
    {
      icon: <Wrench className="h-8 w-8" />,
      title: t('maintenance_title'),
      description: t('maintenance_desc'),
      cta: t('maintenance_cta'),
      href: '#',
    },
    {
      icon: <Banknote className="h-8 w-8" />,
      title: t('financing_title'),
      description: t('financing_desc'),
      cta: t('financing_cta'),
      href: '#',
    },
    {
      icon: <ShieldCheck className="h-8 w-8" />,
      title: t('warranty_title'),
      description: t('warranty_desc'),
      cta: t('warranty_cta'),
      href: '#',
    },
  ];

  return (
    <div className="bg-gray-50 py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">{t('title')}</h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">{t('subtitle')}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DienstenPage;
