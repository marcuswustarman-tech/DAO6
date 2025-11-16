'use client';

import { GraduationCap, Heart, Target, Zap, Clock } from 'lucide-react';
import Link from 'next/link';

const RequirementsSection = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">你是否符合基本条件</h2>
        <div className="glass p-8 md:p-12 rounded-2xl max-w-4xl mx-auto">
          <p className="text-xl text-center text-gray-300 mb-8">
            严格的准入标准,确保外汇培训质量 - 每个人只有一次进入的机会
          </p>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <GraduationCap className="w-6 h-6 text-accent-blue" />
                人群画像
              </h3>
              <div className="space-y-3">
                <div className="glass p-4 rounded-lg">
                  <div className="font-semibold mb-1">学历与年龄</div>
                  <div className="text-gray-400 text-sm">大专学历以上,35岁以下</div>
                </div>
                <div className="glass p-4 rounded-lg">
                  <div className="font-semibold mb-1">心理素质</div>
                  <div className="text-gray-400 text-sm">认真、细心、耐心、心理健康</div>
                </div>
                <div className="glass p-4 rounded-lg">
                  <div className="font-semibold mb-1">性格特质</div>
                  <div className="text-gray-400 text-sm">性格内向、稳重、纪律严明且执行力强</div>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Clock className="w-6 h-6 text-accent-purple" />
                时间与环境
              </h3>
              <div className="space-y-3">
                <div className="glass p-4 rounded-lg">
                  <div className="font-semibold mb-1">时间投入</div>
                  <div className="text-gray-400 text-sm">连续30个工作日（约45天）</div>
                </div>
                <div className="glass p-4 rounded-lg">
                  <div className="font-semibold mb-1">设备要求</div>
                  <div className="text-gray-400 text-sm">Windows电脑</div>
                </div>
                <div className="glass p-4 rounded-lg">
                  <div className="font-semibold mb-1">环境要求</div>
                  <div className="text-gray-400 text-sm">独立的交易环境,专注不被打扰</div>
                </div>
              </div>
            </div>
          </div>
          <div className="text-center pt-6 border-t border-dark-border">
            <Link
              href="/assessment"
              className="inline-block px-8 py-4 bg-gradient-to-r from-accent-blue to-accent-purple rounded-lg font-semibold text-lg hover:shadow-lg hover:shadow-accent-blue/50 transition-all"
            >
              开始心理测评
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RequirementsSection;
