'use client';

import Link from 'next/link';
import { Mail, Github, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  const footerSections = [
    {
      title: '关于我们',
      links: [
        { name: '公司简介', href: '/about' },
        { name: '我们的使命', href: '/mission' },
        { name: '团队介绍', href: '/team' },
        { name: '联系我们', href: '/contact' },
      ],
    },
    {
      title: '培训课程',
      links: [
        { name: '培训计划', href: '/training' },
        { name: '教育资源', href: '/education' },
        { name: '在线课程', href: '/education' },
        { name: '实战指导', href: '/training' },
      ],
    },
    {
      title: '资源中心',
      links: [
        { name: '交易博客', href: '/blog' },
        { name: '量化工具', href: '/tools' },
        { name: '经济日历', href: '/resources#calendar' },
        { name: '行情分析', href: '/resources#market' },
      ],
    },
    {
      title: '支持',
      links: [
        { name: '常见问题', href: '/faq' },
        { name: '隐私政策', href: '/privacy' },
        { name: '服务条款', href: '/terms' },
        { name: '捐赠支持', href: '/donate' },
      ],
    },
  ];

  return (
    <footer className="bg-dark-lighter border-t border-dark-border">
      <div className="container-custom py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <span className="text-2xl font-bold gradient-text">明DAO</span>
            </Link>
            <p className="text-gray-400 text-sm mb-4">
              精准、专业、高效
              <br />
              免费培养真正的外汇交易专家
            </p>
            <div className="flex space-x-4">
              <a
                href="mailto:Mojie_yc@outlook.com"
                className="p-2 rounded-lg hover:bg-dark-light transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg hover:bg-dark-light transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg hover:bg-dark-light transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links Sections */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-white font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-accent-blue transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-dark-border">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm">
              © 2025 明DAO Trading Incubator. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link href="/privacy" className="text-gray-500 hover:text-accent-blue transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-500 hover:text-accent-blue transition-colors">
                Terms of Service
              </Link>
              <Link href="/sitemap" className="text-gray-500 hover:text-accent-blue transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
