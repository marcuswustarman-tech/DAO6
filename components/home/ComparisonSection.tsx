'use client';

import { Check, X } from 'lucide-react';

const ComparisonSection = () => {
  const mingdaoFeatures = [
    '完全免费 - 无任何培训费用',
    '实战培养 - 30天系统化职业训练',
    '精准筛选 - 不适合直接劝退,避免浪费时间',
    '资金支持 - 通过考核后提供交易资金',
    '高额分成 - 盈利60%-90%归你所有',
    '职业发展 - 培养独立交易员或基金经理',
    '严格纪律 - 军事化管理,培养职业素养',
  ];

  const traditionalFeatures = [
    '高额学费 - 动辄数万元培训费',
    '理论为主 - 缺乏实战指导',
    '来者不拒 - 只要交钱就能学',
    '自负盈亏 - 交易全靠自己',
    '无后续支持 - 培训结束即结束',
    '无职业规划 - 学完后自己摸索',
    '松散管理 - 容易养成不良交易习惯',
  ];

  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">VS 传统外汇培训</h2>
          <p className="text-xl text-gray-400">
            我们致力于用最短的时间从大量人群中筛选出少数适合做外汇交易的人才并进行培养并给予支持
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* MingDAO */}
          <div className="glass p-8 rounded-2xl border-2 border-accent-blue/50">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-accent-blue to-accent-purple rounded-full flex items-center justify-center">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-bold gradient-text">明DAO</h3>
            </div>
            <ul className="space-y-4">
              {mingdaoFeatures.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-accent-green flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Traditional */}
          <div className="glass p-8 rounded-2xl border-2 border-gray-700">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center">
                <X className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-bold text-gray-400">传统培训机构</h3>
            </div>
            <ul className="space-y-4">
              {traditionalFeatures.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-500">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;
