'use client';

import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-600 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Autobedrijf Karbo</h3>
            <p className="mt-2 text-sm">Zanderijweg 21, 1403 XW, Bussum</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Contact</h3>
            <p className="mt-2 text-sm">Telefoon: 035-6989696</p>
            <p className="text-sm">WhatsApp: +31 6 83590490</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Openingstijden</h3>
            <p className="mt-2 text-sm">Maandag - Vrijdag: 09:00 - 18:00</p>
            <p className="text-sm">Zaterdag: 09:00 - 17:00</p>
            <p className="text-sm">Zondag: Gesloten</p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-200 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Autobedrijf Karbo. Alle rechten voorbehouden.</p>
          <p className="mt-1">
            Website gemaakt door <a href="https://www.evowebsites.nl" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Evowebsites.nl</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
