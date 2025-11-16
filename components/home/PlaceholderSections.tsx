export const VideosSection = () => {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <h2 className="text-4xl font-bold text-center mb-8">交易员纪录片</h2>
        <p className="text-center text-gray-400">视频区域 - 可集成YouTube/B站视频</p>
      </div>
    </div>
  );
};

export const StatsSection = () => {
  return (
    <div className="section-padding bg-dark-lighter/50">
      <div className="container-custom">
        <h2 className="text-4xl font-bold text-center mb-8">平台数据</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="glass p-6 rounded-lg text-center">
            <div className="text-3xl font-bold gradient-text mb-2">500+</div>
            <div className="text-gray-400">已培训学员</div>
          </div>
          <div className="glass p-6 rounded-lg text-center">
            <div className="text-3xl font-bold gradient-text mb-2">12%</div>
            <div className="text-gray-400">通过率</div>
          </div>
          <div className="glass p-6 rounded-lg text-center">
            <div className="text-3xl font-bold gradient-text mb-2">30天</div>
            <div className="text-gray-400">平均培训周期</div>
          </div>
          <div className="glass p-6 rounded-lg text-center">
            <div className="text-3xl font-bold gradient-text mb-2">60-90%</div>
            <div className="text-gray-400">分成比例</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const TestimonialsSection = () => {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <h2 className="text-4xl font-bold text-center mb-8">学员感言</h2>
        <p className="text-center text-gray-400">学员评价区域</p>
      </div>
    </div>
  );
};

export const CTASection = () => {
  return (
    <div className="section-padding bg-gradient-to-r from-accent-blue/20 to-accent-purple/20">
      <div className="container-custom text-center">
        <h2 className="text-4xl font-bold mb-4">准备好开启你的外汇交易员生涯了吗?</h2>
        <p className="text-xl text-gray-300 mb-8">
          记住:最大风险是淘汰,成本是时间。若明朗、准备就绪,预约面试。通过后,入训。
        </p>
        <a
          href="/assessment"
          className="inline-block px-8 py-4 bg-gradient-to-r from-accent-blue to-accent-purple rounded-lg font-semibold text-lg hover:shadow-lg hover:shadow-accent-blue/50 transition-all"
        >
          立即预约面试
        </a>
      </div>
    </div>
  );
};
