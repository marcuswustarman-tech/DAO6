import { DynamicBackground } from '@/components/backgrounds/DynamicBackground';

export default function TrainingPage() {
  return (
    <>
      <DynamicBackground type="neural" />
      <div className="min-h-screen pt-32 pb-20">
        <div className="container-custom">
          <h1 className="text-5xl font-bold mb-8 text-center">培训计划</h1>
          <p className="text-xl text-gray-400 text-center mb-12">
            30天系统化培训流程
          </p>
          <div className="glass p-8 rounded-2xl">
            <p className="text-gray-300 text-center">
              培训详细内容正在完善中...
              <br />
              请先完成心理测评或查看FAQ了解更多信息。
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
