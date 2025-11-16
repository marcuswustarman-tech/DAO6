'use client';

import { useEffect, useState } from 'react';
import { DynamicBackground } from '@/components/backgrounds/DynamicBackground';
import { Copy, Check, Trophy, Users, TrendingUp, Award } from 'lucide-react';

const DonatePage = () => {
  const [currentAmount, setCurrentAmount] = useState(999);
  const [copied, setCopied] = useState(false);

  const walletAddress = 'TVHj21ExdhdUS42Zx9KwqcxCDBKebqWwV7';
  const contactEmail = 'x.stark.dylan@gmail.com';

  useEffect(() => {
    // Simulate daily increase
    const startDate = new Date('2025-10-01');
    const today = new Date();
    const daysPassed = Math.floor(
      (today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
    );
    setCurrentAmount(999 + daysPassed * 5);
  }, []);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const benefits = [
    {
      icon: Users,
      title: '顶尖交易员集训',
      description: '参与会员社区的顶尖交易员集训课程，学习专业交易技术和策略，掌握市场核心规律',
    },
    {
      icon: TrendingUp,
      title: '21天教练陪跑',
      description: '专业教练一对一指导，21天密集训练，快速提升交易能力，避免常见错误',
    },
    {
      icon: Trophy,
      title: '挑战晋级机会',
      description: '成绩优异可自愿参与挑战，挑战成功获得终身进阶受训资格及实盘操作权',
    },
  ];

  const rewards = [
    {
      icon: Award,
      title: '终身进阶受训',
      description: '获得终身进阶培训资格，持续提升交易技能，成为顶尖交易员，享受持续的专业指导',
    },
    {
      icon: Trophy,
      title: '1-20万$ MOM操作权',
      description: '获得1万到20万美元的资金管理权限，在顶尖矩阵俱乐部进行实盘操作，实现财富增长',
    },
  ];

  return (
    <>
      <DynamicBackground type="globe" />
      <main className="min-h-screen pt-32 pb-20">
        <div className="container-custom max-w-4xl">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              全球试用会员
              <br />
              招募计划
            </h1>
            <p className="text-xl text-gray-400">
              自2025年10月1日起全球范围接受捐赠成为90天试用会员
            </p>
          </div>

          {/* Key Info Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="glass p-6 rounded-xl text-center">
              <div className="text-4xl font-bold gradient-text mb-2">90天</div>
              <div className="text-gray-400">试用期</div>
            </div>
            <div className="glass p-6 rounded-xl text-center">
              <div className="text-4xl font-bold gradient-text mb-2">21天</div>
              <div className="text-gray-400">教练陪跑</div>
            </div>
            <div className="glass p-6 rounded-xl text-center">
              <div className="text-4xl font-bold gradient-text mb-2">终身</div>
              <div className="text-gray-400">晋级机会</div>
            </div>
          </div>

          {/* Current Donation Amount */}
          <div className="glass p-8 md:p-12 rounded-2xl mb-12 text-center border-2 border-accent-blue/30">
            <div className="mb-4">
              <div className="text-sm uppercase tracking-wider text-gray-400 mb-2">
                CURRENT DONATION AMOUNT
              </div>
              <div className="text-6xl md:text-7xl font-bold gradient-text mb-2">
                ${currentAmount}
              </div>
              <div className="text-lg text-gray-400">USDT / USDC</div>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-dark-border">
              <div>
                <div className="text-sm text-gray-400 mb-1">起始金额</div>
                <div className="text-2xl font-bold text-accent-blue">$999</div>
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-1">每日增长</div>
                <div className="text-2xl font-bold text-accent-green">+$5</div>
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-1">支付方式</div>
                <div className="text-lg font-semibold">仅加密货币</div>
              </div>
            </div>

            <p className="text-xs text-gray-500 mt-4">金额每日自动增加 $5</p>
          </div>

          {/* Wallet Address */}
          <div className="glass p-8 rounded-2xl mb-12">
            <h3 className="text-2xl font-bold mb-6 text-center">捐赠地址</h3>
            <div className="space-y-4">
              <div>
                <div className="text-sm text-gray-400 mb-2">USDT TRC20 钱包地址</div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 glass p-4 rounded-lg font-mono text-sm break-all text-accent-blue">
                    {walletAddress}
                  </div>
                  <button
                    onClick={() => copyToClipboard(walletAddress)}
                    className="p-4 glass-hover rounded-lg transition-all flex-shrink-0"
                    aria-label="Copy wallet address"
                  >
                    {copied ? (
                      <Check className="w-5 h-5 text-accent-green" />
                    ) : (
                      <Copy className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Benefits */}
          <div className="mb-12">
            <h3 className="text-3xl font-bold mb-8 text-center">试用会员权益</h3>
            <p className="text-center text-gray-400 mb-8">
              90天专业培训，开启职业交易员之路
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div key={index} className="glass glass-hover p-6 rounded-xl">
                    <div className="w-12 h-12 bg-gradient-to-r from-accent-blue to-accent-purple rounded-full flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="text-lg font-bold mb-2 flex items-center gap-2">
                      <span className="text-accent-blue text-2xl font-bold">
                        {String.fromCharCode(65 + index)}
                      </span>
                      {benefit.title}
                    </div>
                    <p className="text-gray-400 text-sm">{benefit.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Challenge Rewards */}
          <div className="mb-12">
            <h3 className="text-3xl font-bold mb-8 text-center">挑战成功奖励</h3>
            <p className="text-center text-gray-400 mb-8">
              证明自己的实力，获得终身职业发展机会
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {rewards.map((reward, index) => {
                const Icon = reward.icon;
                return (
                  <div
                    key={index}
                    className="glass p-6 rounded-xl border-2 border-accent-gold/30"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="text-lg font-bold mb-2 flex items-center gap-2">
                      <span className="text-accent-gold text-2xl font-bold">
                        {String.fromCharCode(65 + index)}
                      </span>
                      {reward.title}
                    </div>
                    <p className="text-gray-400 text-sm">{reward.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* How to Donate */}
          <div className="glass p-8 rounded-2xl mb-12">
            <h3 className="text-2xl font-bold mb-6 text-center">如何进行捐赠</h3>
            <p className="text-center text-gray-400 mb-8">
              完成心理测评后，通过邮件联系我们获取捐赠地址
            </p>

            <div className="space-y-4">
              {[
                { num: '1', title: '完成心理测评', desc: '首先完成心理测评，确保您具备成为职业交易员的心理素质' },
                { num: '2', title: '发送邮件申请', desc: `邮件至 ${contactEmail}，说明您的意向` },
                { num: '3', title: '获取捐赠地址', desc: '我们将通过邮件回复您具体的 USDT/USDC 捐赠地址' },
                { num: '4', title: '完成捐赠并开始培训', desc: '按照提供的地址完成捐赠后，即可开始90天试用会员培训' },
              ].map((step) => (
                <div key={step.num} className="flex items-start gap-4 glass-hover p-4 rounded-lg">
                  <div className="w-10 h-10 bg-gradient-to-r from-accent-blue to-accent-purple rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                    {step.num}
                  </div>
                  <div>
                    <div className="font-semibold mb-1">{step.title}</div>
                    <div className="text-sm text-gray-400">{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-4 mt-8">
              <a
                href="/assessment"
                className="flex-1 px-6 py-3 bg-gradient-to-r from-accent-blue to-accent-purple rounded-lg font-semibold text-center hover:shadow-lg hover:shadow-accent-blue/50 transition-all"
              >
                立即完成心理测评
              </a>
              <a
                href={`mailto:${contactEmail}`}
                className="flex-1 px-6 py-3 glass-hover rounded-lg font-semibold text-center transition-all"
              >
                发送邮件申请
              </a>
            </div>
          </div>

          {/* Important Notice */}
          <div className="glass p-6 rounded-xl border-l-4 border-accent-gold">
            <h4 className="font-bold mb-4 text-lg">重要说明</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>• 捐赠将默认为私人自愿行为，无任何商业承诺和约束力</li>
              <li>• 试用会员期限：90天</li>
              <li>• 参与条件：需完成心理测评并通过初步筛选</li>
              <li>• 挑战机会：成绩优异者可自愿参与，非强制要求</li>
            </ul>
          </div>
        </div>
      </main>
    </>
  );
};

export default DonatePage;
