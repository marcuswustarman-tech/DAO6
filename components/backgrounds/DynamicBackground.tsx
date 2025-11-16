'use client';

import { useState, useEffect } from 'react';
import { ParticleBackground } from './ParticleBackground';
import { NeuralNetworkBackground } from './NeuralNetworkBackground';
import { GlobalDataFlowBackground } from './GlobalDataFlowBackground';
import { AbstractFinanceBackground } from './AbstractFinanceBackground';

type BackgroundType = 'particle' | 'neural' | 'globe' | 'finance' | 'all';

interface DynamicBackgroundProps {
  type?: BackgroundType;
  interval?: number; // Time in ms to switch backgrounds when type is 'all'
}

export const DynamicBackground: React.FC<DynamicBackgroundProps> = ({
  type = 'all',
  interval = 10000,
}) => {
  const [currentBg, setCurrentBg] = useState<BackgroundType>('particle');

  useEffect(() => {
    if (type === 'all') {
      const backgrounds: Array<Exclude<BackgroundType, 'all'>> = [
        'particle',
        'neural',
        'globe',
        'finance',
      ];
      let currentIndex = 0;

      const timer = setInterval(() => {
        currentIndex = (currentIndex + 1) % backgrounds.length;
        setCurrentBg(backgrounds[currentIndex]);
      }, interval);

      return () => clearInterval(timer);
    } else {
      setCurrentBg(type);
    }
  }, [type, interval]);

  const renderBackground = () => {
    if (type === 'all') {
      switch (currentBg) {
        case 'particle':
          return <ParticleBackground />;
        case 'neural':
          return <NeuralNetworkBackground />;
        case 'globe':
          return <GlobalDataFlowBackground />;
        case 'finance':
          return <AbstractFinanceBackground />;
        default:
          return <ParticleBackground />;
      }
    } else {
      // When type is specified, show all four simultaneously with different layers
      return (
        <>
          <div className="opacity-25">
            <ParticleBackground />
          </div>
          <div className="opacity-25">
            <NeuralNetworkBackground />
          </div>
          <div className="opacity-25">
            <GlobalDataFlowBackground />
          </div>
          <div className="opacity-25">
            <AbstractFinanceBackground />
          </div>
        </>
      );
    }
  };

  // If specific type is selected (not 'all'), show that background
  if (type !== 'all') {
    switch (type) {
      case 'particle':
        return <ParticleBackground />;
      case 'neural':
        return <NeuralNetworkBackground />;
      case 'globe':
        return <GlobalDataFlowBackground />;
      case 'finance':
        return <AbstractFinanceBackground />;
    }
  }

  return (
    <div className="fixed inset-0 -z-10">
      {renderBackground()}
    </div>
  );
};
