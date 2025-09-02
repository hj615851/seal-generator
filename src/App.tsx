import React from 'react';
import { useForm } from 'react-hook-form';
import useSealStore from './useSealStore';

interface SealConfig {
  shape: 'circle';
  width: number;
  text: string;
  color: string;
}

const App: React.FC = () => {
  const config = useSealStore((state) => state.config);
  const setConfig = useSealStore((state) => state.setConfig);
  const { register, handleSubmit } = useForm<SealConfig>({ defaultValues: config });

  const onSubmit = (data: SealConfig) => setConfig(data);

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-2xl mb-4">印章生成器</h1>
      <div className="flex">
        <form onSubmit={handleSubmit(onSubmit)} className="w-1/3 p-4">
          <label>文字</label>
          <input {...register('text')} className="border p-2" />
          <label>颜色</label>
          <input type="color" {...register('color')} />
          <button type="submit" className="bg-blue-500 text-white p-2">应用</button>
        </form>
        <svg width="400" height="400" className="border">
          <circle cx="200" cy="200" r={config.width / 2} stroke={config.color} strokeWidth="2" fill="none" />
          <text x="200" y="200" textAnchor="middle" fill={config.color}>{config.text}</text>
        </svg>
      </div>
      <footer className="text-red-600 mt-4">仅限设计/学习用途，禁止违法使用</footer>
    </div>
  );
};

export default App;