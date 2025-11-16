'use client';

import { useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import Link from 'next/link';
import InterviewModal from '../InterviewModal';

const HeroSection = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <section className="min-h-screen flex items-center justify-center section-padding pt-32">
      <div className="container-custom text-center">
        {/* Main Heading */}
        <div className="mb-12">
          <h1 className="text-7xl md:text-9xl font-bold mb-6 gradient-text tracking-tight" style={{fontFamily: 'Georgia, serif'}}>
            明DAO
          </h1>
          <div className="h-px w-32 mx-auto bg-gradient-to-r from-transparent via-gold to-transparent mb-6"></div>
          <p className="text-2xl md:text-3xl text-gray-300 mb-3 font-light tracking-wide">
            自营交易孵化器
          </p>
          <p className="text-lg md:text-xl text-gray-500 tracking-widest" style={{fontFamily: '-apple-system, sans-serif'}}>
            TRADING INCUBATOR
          </p>
        </div>

        {/* Tagline */}
        <div className="mb-16 space-y-3">
          <h2 className="text-3xl md:text-4xl font-light text-gray-200 tracking-wide">
            精准 · 专业 · 高效
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 font-light">
            免费培养真正的外汇交易专家
          </p>
          <p className="text-base text-gray-500 tracking-wider" style={{fontFamily: '-apple-system, sans-serif'}}>
            PRECISION · PROFESSIONALISM · EFFICIENCY
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-20">
          <Link
            href="/training"
            className="px-10 py-4 gradient-gold rounded font-semibold text-lg text-dark hover:shadow-xl hover:shadow-gold/40 transition-all duration-300 tracking-wide"
            style={{fontFamily: '-apple-system, sans-serif'}}
          >
            了解培训计划
          </Link>
          <button
            onClick={() => setShowModal(true)}
            className="px-10 py-4 glass glass-hover rounded font-semibold text-lg flex items-center gap-2 text-gray-300 border border-gold/30"
            style={{fontFamily: '-apple-system, sans-serif'}}
          >
            预约面试
          </button>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {[
            { value: '500+', label: '已培训学员' },
            { value: '12%', label: '通过率' },
            { value: '30天', label: '培训周期' },
            { value: '60-90%', label: '分成比例' },
          ].map((stat, index) => (
            <div
              key={index}
              className="glass luxury-border p-8 rounded"
            >
              <div className="text-4xl font-bold gradient-text mb-3" style={{fontFamily: 'Georgia, serif'}}>
                {stat.value}
              </div>
              <div className="text-sm text-gray-500 tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="mt-20">
          <div className="w-px h-16 bg-gradient-to-b from-gold/50 to-transparent mx-auto"></div>
        </div>
      </div>

      <InterviewModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </section>
  );
};

export default HeroSection;
