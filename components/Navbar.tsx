'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Globe } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState<'zh' | 'en'>('zh');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = {
    zh: [
      { name: '首页', href: '/' },
      { name: '培训', href: '/training' },
      { name: '教育', href: '/education' },
      { name: '博客', href: '/blog' },
      { name: '测评', href: '/assessment' },
      { name: '量化', href: '/tools' },
      { name: '资源', href: '/resources' },
      { name: 'FAQ', href: '/faq' },
      { name: '捐赠', href: '/donate' },
    ],
    en: [
      { name: 'Home', href: '/' },
      { name: 'Training', href: '/training' },
      { name: 'Education', href: '/education' },
      { name: 'Blog', href: '/blog' },
      { name: 'Assessment', href: '/assessment' },
      { name: 'Quant', href: '/tools' },
      { name: 'Resources', href: '/resources' },
      { name: 'FAQ', href: '/faq' },
      { name: 'Donate', href: '/donate' },
    ],
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'glass py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-gold via-gold-light to-gold rounded opacity-20 blur-sm group-hover:opacity-40 transition-opacity"></div>
              <div className="relative bg-dark-lighter px-6 py-3 rounded border border-gold/20">
                <span className="text-2xl font-bold gradient-text tracking-wide" style={{fontFamily: 'Georgia, serif'}}>明DAO</span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems[language].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="px-4 py-2 rounded text-gray-400 hover:text-gold transition-all duration-300 hover:bg-dark-lighter/50"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Language Toggle & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              onClick={() => setLanguage(language === 'zh' ? 'en' : 'zh')}
              className="p-2 rounded hover:bg-dark-lighter/50 transition-colors text-gray-400 hover:text-gold"
              aria-label="Toggle language"
            >
              <Globe className="w-5 h-5" />
            </button>
            <Link
              href="/assessment"
              className="px-6 py-2.5 gradient-gold rounded font-semibold text-dark hover:shadow-lg hover:shadow-gold/30 transition-all duration-300"
              style={{fontFamily: '-apple-system, sans-serif'}}
            >
              {language === 'zh' ? '开始测评' : 'Start Assessment'}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-dark-lighter transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 glass rounded-lg p-4 space-y-2">
            {navItems[language].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-dark-lighter transition-all"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="flex items-center justify-between pt-4 border-t border-dark-border">
              <button
                onClick={() => setLanguage(language === 'zh' ? 'en' : 'zh')}
                className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-dark-lighter transition-colors"
              >
                <Globe className="w-5 h-5" />
                <span>{language === 'zh' ? 'English' : '中文'}</span>
              </button>
              <Link
                href="/assessment"
                className="px-6 py-2 bg-gradient-to-r from-accent-blue to-accent-purple rounded-lg font-semibold"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {language === 'zh' ? '开始测评' : 'Start'}
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
