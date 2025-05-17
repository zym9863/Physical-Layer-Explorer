export interface EncodingMethod {
  id: string;
  name: string;
  description: string;
  generateWaveform: (bits: string) => WaveformPoint[];
}

export interface WaveformPoint {
  x: number;
  y: number;
  bit?: string;
  transition?: boolean;
}

// 不归零编码 (NRZ)
const generateNRZ = (bits: string): WaveformPoint[] => {
  const points: WaveformPoint[] = [];
  const bitLength = 20; // 每个比特的长度（像素）
  
  for (let i = 0; i < bits.length; i++) {
    const bit = bits[i];
    const startX = i * bitLength;
    const endX = (i + 1) * bitLength;
    
    // 比特0表示为低电平，比特1表示为高电平
    const y = bit === '0' ? -1 : 1;
    
    // 添加起始点
    points.push({ x: startX, y, bit, transition: i > 0 && bits[i] !== bits[i-1] });
    
    // 添加结束点
    points.push({ x: endX, y });
  }
  
  return points;
};

// 归零编码 (RZ)
const generateRZ = (bits: string): WaveformPoint[] => {
  const points: WaveformPoint[] = [];
  const bitLength = 20; // 每个比特的长度（像素）
  
  for (let i = 0; i < bits.length; i++) {
    const bit = bits[i];
    const startX = i * bitLength;
    const middleX = startX + bitLength / 2;
    const endX = (i + 1) * bitLength;
    
    // 比特0表示为低电平，比特1表示为高电平然后归零
    const y = bit === '0' ? -1 : 1;
    
    // 添加起始点
    points.push({ x: startX, y, bit, transition: i > 0 });
    
    // 添加中间点（归零）
    points.push({ x: middleX, y });
    points.push({ x: middleX, y: 0, transition: true });
    
    // 添加结束点
    points.push({ x: endX, y: 0 });
  }
  
  return points;
};

// 曼彻斯特编码
const generateManchester = (bits: string): WaveformPoint[] => {
  const points: WaveformPoint[] = [];
  const bitLength = 20; // 每个比特的长度（像素）
  
  for (let i = 0; i < bits.length; i++) {
    const bit = bits[i];
    const startX = i * bitLength;
    const middleX = startX + bitLength / 2;
    const endX = (i + 1) * bitLength;
    
    // 比特0表示为从高到低的跳变，比特1表示为从低到高的跳变
    const startY = bit === '0' ? 1 : -1;
    const endY = bit === '0' ? -1 : 1;
    
    // 添加起始点
    points.push({ x: startX, y: startY, bit, transition: i > 0 });
    
    // 添加中间点（跳变）
    points.push({ x: middleX, y: startY, transition: true });
    points.push({ x: middleX, y: endY });
    
    // 添加结束点
    points.push({ x: endX, y: endY });
  }
  
  return points;
};

// 差分曼彻斯特编码
const generateDiffManchester = (bits: string): WaveformPoint[] => {
  const points: WaveformPoint[] = [];
  const bitLength = 20; // 每个比特的长度（像素）
  
  // 初始状态，假设从低到高
  let lastEndY = -1;
  
  for (let i = 0; i < bits.length; i++) {
    const bit = bits[i];
    const startX = i * bitLength;
    const middleX = startX + bitLength / 2;
    const endX = (i + 1) * bitLength;
    
    // 比特0表示为始终有跳变，比特1表示为中间有跳变
    const startY = lastEndY;
    let endY;
    
    if (bit === '0') {
      // 比特0：开始时有跳变
      endY = -startY;
    } else {
      // 比特1：保持相同的开始电平
      endY = startY;
    }
    
    // 添加起始点
    points.push({ x: startX, y: startY, bit, transition: i > 0 && startY !== lastEndY });
    
    // 添加中间点（总是有跳变）
    points.push({ x: middleX, y: startY, transition: true });
    points.push({ x: middleX, y: -startY });
    
    // 添加结束点
    points.push({ x: endX, y: endY });
    
    // 更新最后的状态
    lastEndY = endY;
  }
  
  return points;
};

// AMI编码（交替标记反转）
const generateAMI = (bits: string): WaveformPoint[] => {
  const points: WaveformPoint[] = [];
  const bitLength = 20; // 每个比特的长度（像素）
  
  let lastOnePolarity = 1; // 跟踪最后一个"1"的极性
  
  for (let i = 0; i < bits.length; i++) {
    const bit = bits[i];
    const startX = i * bitLength;
    const endX = (i + 1) * bitLength;
    
    // 比特0表示为零电平，比特1交替使用正负电平
    let y;
    if (bit === '0') {
      y = 0;
    } else {
      lastOnePolarity = -lastOnePolarity; // 交替极性
      y = lastOnePolarity;
    }
    
    // 添加起始点
    points.push({ x: startX, y, bit, transition: i > 0 && y !== points[points.length - 1].y });
    
    // 添加结束点
    points.push({ x: endX, y });
  }
  
  return points;
};

export const encodingMethods: EncodingMethod[] = [
  {
    id: 'nrz',
    name: '不归零编码 (NRZ)',
    description: '不归零编码中，比特1表示为高电平，比特0表示为低电平。信号在整个比特周期内保持不变，不会在比特周期内回到零电平。',
    generateWaveform: generateNRZ
  },
  {
    id: 'rz',
    name: '归零编码 (RZ)',
    description: '归零编码中，比特1表示为高电平后归零，比特0表示为低电平后归零。信号在每个比特周期的中间回到零电平。',
    generateWaveform: generateRZ
  },
  {
    id: 'manchester',
    name: '曼彻斯特编码',
    description: '曼彻斯特编码中，比特1表示为从低到高的跳变，比特0表示为从高到低的跳变。每个比特周期中间都有一次跳变，便于时钟恢复。',
    generateWaveform: generateManchester
  },
  {
    id: 'diff-manchester',
    name: '差分曼彻斯特编码',
    description: '差分曼彻斯特编码中，比特1表示为与上一个比特结束电平相同的开始电平，比特0表示为与上一个比特结束电平相反的开始电平。每个比特周期中间都有一次跳变。',
    generateWaveform: generateDiffManchester
  },
  {
    id: 'ami',
    name: '交替标记反转 (AMI)',
    description: '交替标记反转编码中，比特0表示为零电平，比特1交替使用正电平和负电平表示。这种编码方式有助于减少直流分量。',
    generateWaveform: generateAMI
  }
];
