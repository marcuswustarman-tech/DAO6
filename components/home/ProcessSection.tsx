'use client';

const ProcessSection = () => {
  const steps = [
    {
      num: '1',
      period: '第1-5个工作日',
      title: '规则学习',
      description: '完成15个标准进场点练习,熟悉外汇交易系统基本规则',
      note: '5天内未通过规则考核将被劝退',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      num: '2',
      period: '第6-20个工作日',
      title: '盈利练习',
      description: '找到适合自己的外汇交易品种,按照盈利考核标准进行练习',
      note: '保持操作一致性,不错单、不漏单、不亏损',
      color: 'from-purple-500 to-pink-500',
    },
    {
      num: '3',
      period: '第21-30个工作日',
      title: '盈利考核',
      description: '连续10个工作日每天做到不错单、不漏单、不亏损',
      note: '通过考核进入小额实盘阶段',
      color: 'from-green-500 to-emerald-500',
    },
    {
      num: '★',
      period: '小额实盘 → 大额矩阵',
      title: '职业交易员',
      description: '20个工作日小额实盘固化后,进入大额矩阵',
      note: '完全自由的工作时间,开始独立外汇交易员生涯',
      color: 'from-yellow-500 to-orange-500',
    },
  ];

  return (
    <section className="section-padding bg-gradient-to-b from-dark-lighter/50 to-transparent">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">培训流程</h2>
          <p className="text-xl text-gray-400">
            我们致力于用最短的时间从大量人群中筛选出少数适合做外汇交易的人才并进行培养并给予支持
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-blue via-accent-purple to-accent-green hidden md:block"></div>

          {/* Steps */}
          <div className="space-y-12">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`flex flex-col md:flex-row items-start md:items-center gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <div className="glass glass-hover p-6 rounded-2xl inline-block">
                    <div className="text-accent-blue font-semibold mb-2">{step.period}</div>
                    <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                    <p className="text-gray-400 mb-4">{step.description}</p>
                    <div className={`inline-block px-4 py-2 rounded-lg bg-gradient-to-r ${step.color} bg-opacity-20 border border-opacity-50`}>
                      <p className="text-sm">{step.note}</p>
                    </div>
                  </div>
                </div>

                {/* Number Badge */}
                <div className="relative flex-shrink-0">
                  <div className={`w-16 h-16 bg-gradient-to-r ${step.color} rounded-full flex items-center justify-center text-2xl font-bold shadow-lg`}>
                    {step.num}
                  </div>
                  <div className={`absolute inset-0 bg-gradient-to-r ${step.color} rounded-full blur-xl opacity-50 animate-pulse-slow`}></div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="flex-1 hidden md:block"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
