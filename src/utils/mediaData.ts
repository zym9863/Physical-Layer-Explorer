export interface MediaType {
  id: string;
  name: string;
  image: string;
  description: string;
  properties: {
    bandwidth: string;
    attenuation: string;
    noiseImmunity: string;
    cost: string;
    maxDistance: string;
    applications: string[];
  };
  advantages: string[];
  disadvantages: string[];
}

export const mediaTypes: MediaType[] = [
  {
    id: 'twisted-pair',
    name: '双绞线',
    image: 'twisted-pair.svg',
    description: '双绞线是由两根相互绝缘的铜导线按一定密度互相绞合而成的传输介质。绞合可以减少电磁干扰。',
    properties: {
      bandwidth: '最高可达10Gbps',
      attenuation: '中等',
      noiseImmunity: '中等',
      cost: '低',
      maxDistance: '100米左右',
      applications: ['局域网', '电话网络', 'DSL宽带']
    },
    advantages: [
      '成本低廉',
      '安装简单',
      '灵活性高'
    ],
    disadvantages: [
      '传输距离有限',
      '易受电磁干扰',
      '带宽受限'
    ]
  },
  {
    id: 'coaxial',
    name: '同轴电缆',
    image: 'coaxial.svg',
    description: '同轴电缆由内导体、绝缘层、外导体屏蔽层和外护套组成。外导体屏蔽层可以有效减少电磁干扰。',
    properties: {
      bandwidth: '最高可达数百Mbps',
      attenuation: '低',
      noiseImmunity: '高',
      cost: '中等',
      maxDistance: '500米左右',
      applications: ['有线电视', '传统以太网', '长距离电话线路']
    },
    advantages: [
      '抗干扰能力强',
      '传输距离较长',
      '带宽较高'
    ],
    disadvantages: [
      '比双绞线贵',
      '安装不如双绞线方便',
      '弯曲半径大'
    ]
  },
  {
    id: 'fiber-optic',
    name: '光纤',
    image: 'fiber-optic.svg',
    description: '光纤是一种由玻璃或塑料制成的细丝，可以传导光信号。光信号在光纤中通过全反射原理传播。',
    properties: {
      bandwidth: '可达数Tbps',
      attenuation: '极低',
      noiseImmunity: '极高',
      cost: '高',
      maxDistance: '数十公里到数百公里',
      applications: ['长距离通信', '高速互联网', '数据中心互连']
    },
    advantages: [
      '带宽极高',
      '传输距离远',
      '完全不受电磁干扰',
      '安全性高'
    ],
    disadvantages: [
      '成本高',
      '安装和维护复杂',
      '连接器昂贵'
    ]
  },
  {
    id: 'wireless',
    name: '无线传输',
    image: 'wireless.svg',
    description: '无线传输使用电磁波在空中传播信号，无需物理连接。常见的无线传输包括Wi-Fi、蜂窝网络等。',
    properties: {
      bandwidth: '取决于频段，从数Mbps到数Gbps不等',
      attenuation: '高（受距离和障碍物影响）',
      noiseImmunity: '低',
      cost: '中等（基础设施成本高）',
      maxDistance: '从数米到数公里不等',
      applications: ['移动通信', 'Wi-Fi网络', '卫星通信']
    },
    advantages: [
      '无需物理连接',
      '移动性好',
      '部署灵活'
    ],
    disadvantages: [
      '易受干扰',
      '安全性较低',
      '传输质量受环境影响大',
      '带宽共享'
    ]
  }
];
