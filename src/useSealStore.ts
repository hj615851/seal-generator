import { create } from 'zustand';

interface SealConfig {
  shape: 'circle';
  width: number;
  text: string;
  color: string;
}

interface SealState {
  config: SealConfig;
  setConfig: (config: SealConfig) => void;
}

const useSealStore = create<SealState>((set) => ({
  config: {
    shape: 'circle',
    width: 200,
    text: '测试印章',
    color: '#C00000'
  },
  setConfig: (config) => set({ config })
}));

export default useSealStore;