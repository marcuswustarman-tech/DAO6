'use client';

import { useState } from 'react';
import { DynamicBackground } from '@/components/backgrounds/DynamicBackground';
import { Search, ChevronDown, Mail } from 'lucide-react';

const FAQPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openItems, setOpenItems] = useState<{ [key: string]: boolean }>({});

  const faqCategories = [
    {
      title: '关于明DAO',
      items: [
        {
          q: '什么是明DAO外汇交易员培训？',
          a: '明DAO是一个专业的自营交易孵化器，专注于筛选和培养顶尖外汇交易员。我们提供完全免费的30天系统化培训，通过考核后提供实盘资金，并给予60%-90%的高额分成。',
        },
        {
          q: '为什么筛选如此严格？',
          a: '外汇交易是一项极具挑战性的职业，需要特定的心理素质和性格特质。我们不希望浪费任何人的时间，因此会在30个工作日内快速判断您是否适合这个职业。',
        },
        {
          q: '30个工作日会学习什么？',
          a: '前5天学习基本规则和标准进场点，第6-20天进行盈利练习，第21-30天进行盈利考核。整个过程注重实战，而非理论。',
        },
        {
          q: '为什么只有一次机会？',
          a: '我们希望每位申请者都能认真对待这次机会。一次机会制度确保了申请者在充分了解项目后再做决定，避免浪费双方的时间和资源。',
        },
        {
          q: '通过考核的概率有多大？',
          a: '历史数据显示，最终通过率约为10-15%。这个比例反映了交易员职业的高标准要求。',
        },
      ],
    },
    {
      title: '关于培训',
      items: [
        {
          q: '培训是免费的吗？',
          a: '是的，完全免费。我们不收取任何培训费用，因为我们的盈利模式是通过培养出优秀的交易员，从其盈利中分成。',
        },
        {
          q: '需要什么样的基础条件？',
          a: '大专学历以上，35岁以下，性格内向稳重，有独立的交易环境，能够连续30个工作日全程参与培训。',
        },
        {
          q: '5天不能完成规则考核会怎样？',
          a: '如果5个工作日内无法完成15个标准进场点练习，说明您可能不适合外汇交易，我们会如实告知并劝退。',
        },
        {
          q: '通过考核后可以获得什么？',
          a: '通过考核后，您将获得实盘交易资金，盈利的60%-90%归您所有，并有机会成为独立交易员或基金经理。',
        },
        {
          q: '学习过程中可以提问吗？',
          a: '可以。每天20:00有团队复盘会议，您可以在会议中提问和交流。',
        },
      ],
    },
    {
      title: '关于收入与分润',
      items: [
        {
          q: '关于收入、社保、底薪和薪资结构',
          a: '交易员是自由职业，没有底薪和社保。收入完全来自交易盈利分成，初级交易员月收入1-3万元，中级3-6万元，资深6-10万元以上。',
        },
        {
          q: '通过考核后的收入分配如何？',
          a: '战利品至少60%属于你，随着能力提升，分成比例可达90%以上。具体分成根据交易表现和资金规模确定。',
        },
        {
          q: '小额实盘的风控要求是什么？',
          a: '需要连续20个工作日保持稳定盈利，不错单、不漏单、不亏损，单日最大回撤不超过规定比例。',
        },
        {
          q: '为什么不需要付学费？',
          a: '因为我们的商业模式不是靠培训收费，而是培养出优秀交易员后，从其盈利中获得分成。这确保了我们与学员利益一致。',
        },
      ],
    },
    {
      title: '交易铁律',
      items: [
        {
          q: '什么是交易铁律？',
          a: '交易铁律是必须严格遵守的规则，包括交易规则红线和会议纪律红线。违反任何一条都可能导致淘汰。',
        },
        {
          q: '交易规则红线有哪些？',
          a: '不错单（严格按照系统信号进场）、不漏单（不错过系统信号）、不亏损（严格执行止损）、不违规（不超出仓位限制）。',
        },
        {
          q: '会议纪律红线有哪些？',
          a: '准时参加每日20:00团队复盘会议，会议期间不得迟到早退，认真记录和反馈，不得无故缺席。',
        },
        {
          q: '如果不适合做交易会怎样？',
          a: '我们会在发现问题时及时告知您，并建议您退出培训。这是为了避免浪费您的时间，让您尽快寻找更适合的职业方向。',
        },
      ],
    },
    {
      title: '其他问题',
      items: [
        {
          q: '为什么说"年轻人更适合"？',
          a: '交易需要长时间保持高度专注，适应新规则的能力，以及承受压力的心理韧性。这些特质在35岁以下的年轻人中更常见。',
        },
        {
          q: '交易有风险吗？',
          a: '交易本身有风险，但在培训期间，您不需要投入任何资金。通过考核后，交易资金由我们提供，您的最大风险只是淘汰，成本只是时间。',
        },
        {
          q: '我可以一边工作一边参加培训吗？',
          a: '不可以。培训需要连续30个工作日全程参与，每天13:30-21:30在线。这是成为职业交易员的必要投入。',
        },
        {
          q: '通过考核后还需要每天在线吗？',
          a: '是的。交易时段为周一到周五13:30-21:30，每天20:00还有团队复盘会议。但这是作为职业交易员的工作时间，您可以获得相应的盈利分成。',
        },
      ],
    },
  ];

  const toggleItem = (category: string, index: number) => {
    const key = `${category}-${index}`;
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredCategories = faqCategories.map((category) => ({
    ...category,
    items: category.items.filter(
      (item) =>
        item.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.a.toLowerCase().includes(searchTerm.toLowerCase())
    ),
  }));

  return (
    <>
      <DynamicBackground type="finance" />
      <main className="min-h-screen pt-32 pb-20">
        <div className="container-custom max-w-5xl">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">常见问题解答</h1>
            <p className="text-xl text-gray-400 mb-8">
              开启职业交易之路前，先读懂这些问题
            </p>

            {/* Search */}
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="搜索问题..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 glass rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-blue text-white"
              />
            </div>
          </div>

          {/* FAQ Categories */}
          <div className="space-y-8">
            {filteredCategories.map((category, catIndex) => (
              <div key={catIndex} className="glass p-6 md:p-8 rounded-2xl">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <span className="text-accent-blue">{category.title}</span>
                  <span className="text-sm text-gray-500">
                    {category.items.length}
                  </span>
                </h2>

                <div className="space-y-4">
                  {category.items.map((item, itemIndex) => {
                    const key = `${category.title}-${itemIndex}`;
                    const isOpen = openItems[key];

                    return (
                      <div
                        key={itemIndex}
                        className="glass-hover rounded-lg overflow-hidden"
                      >
                        <button
                          onClick={() => toggleItem(category.title, itemIndex)}
                          className="w-full p-4 flex items-center justify-between text-left"
                        >
                          <span className="font-semibold pr-4">{item.q}</span>
                          <ChevronDown
                            className={`w-5 h-5 flex-shrink-0 transition-transform ${
                              isOpen ? 'transform rotate-180' : ''
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <div className="px-4 pb-4 text-gray-400 leading-relaxed border-t border-dark-border pt-4 mt-2">
                            {item.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="mt-12 glass p-8 rounded-2xl text-center">
            <Mail className="w-12 h-12 mx-auto mb-4 text-accent-blue" />
            <h3 className="text-2xl font-bold mb-2">没有找到答案？</h3>
            <p className="text-gray-400 mb-6">
              联系我们的团队长，我们将尽快为您解答疑问
            </p>
            <a
              href="mailto:Mojie_yc@outlook.com"
              className="inline-block px-8 py-3 bg-gradient-to-r from-accent-blue to-accent-purple rounded-lg font-semibold hover:shadow-lg hover:shadow-accent-blue/50 transition-all"
            >
              联系团队长
            </a>
          </div>
        </div>
      </main>
    </>
  );
};

export default FAQPage;
