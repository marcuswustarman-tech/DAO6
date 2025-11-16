'use client';

import { Target, TrendingUp, Users, Award } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: Target,
      title: '精准筛选',
      description: '30个工作日内判断是否适合外汇交易，避免浪费时间。不适合我们会如实告知，适合则全力培养。',
      color: 'from-accent-blue to-cyan-500',
    },
    {
      icon: TrendingUp,
      title: '快速成长',
      description: '科学避开错误定式，让合适的人在30个工作日内达到专家10-20年的外汇交易水平。',
      color: 'from-accent-purple to-pink-500',
    },
    {
      icon: Users,
      title: '高额分成',
      description: '战利品至少60%属于你，随能力提升最高可达90%以上。荣辱与共，合作共赢。',
      color: 'from-accent-green to-emerald-500',
    },
  ];

  return (
    <section className="section-padding bg-gradient-to-b from-transparent to-dark-lighter/50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">为什么选择明DAO</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            专注筛选和培养顶尖外汇交易员，培养真正适合的人，留下极少数，劝返大多数
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass glass-hover p-8 rounded-2xl group"
            >
              <div className="relative mb-6">
                <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity`}></div>
                <div className={`relative w-16 h-16 bg-gradient-to-r ${feature.color} rounded-full flex items-center justify-center`}>
                  <feature.icon className="w-8 h-8" />
                </div>
              </div>
              <div className="text-4xl font-bold gradient-text mb-2">{index + 1}</div>
              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
