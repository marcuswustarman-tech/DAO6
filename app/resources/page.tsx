import { DynamicBackground } from '@/components/backgrounds/DynamicBackground';
export default function Page() {
  return (<><DynamicBackground type="neural" /><div className="min-h-screen pt-32 pb-20"><div className="container-custom"><h1 className="text-5xl font-bold mb-8 text-center">资源中心</h1><div className="glass p-8 rounded-2xl"><p className="text-gray-300 text-center">行情分析、经济日历、交易员排行榜等资源正在开发中...</p></div></div></div></>);
}
