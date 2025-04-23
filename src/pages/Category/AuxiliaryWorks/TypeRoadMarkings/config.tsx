export const configFormView: any = {
  LONGITUDINAL_SINGLE_LINE: ['radio', 'lineWidth', 'lineLength', 'isCalculate', 'distance'],
  LONGITUDINAL_DOUBLE_LINE: [
    'radio',
    'lineWidth',
    'lineLength',
    'isCalculate',
    'distance',
    'lineWidth2',
    'isCalculate2',
    'distance2'
  ],
  WALKING_LINE: ['length', 'isCalculate', 'distance', 'width'],
  SPEED_REDUCTION: ['lineLength', 'isCalculate', 'distance'],
  DIAMOND_MARKING: ['frameSize'],
  DIRECTION_ARROW: ['frameSize', 'directionalType'],
  STOP_LINE: ['length']
};

export const typeArrow: any = [
  {
    label: 'Trái - Tốc độ thấp',
    value: 'LEFT_LOW_SPEED',
    size: '0.75 x 3',
    theoretical: '0.69'
  },
  {
    label: 'Trái - Tốc độ cao',
    value: 'LEFT_HIGH_SPEED',
    size: '1.5 x 6',
    theoretical: '1.39'
  },
  {
    label: 'Trái - Tốc độ >= 100 km/h',
    value: 'LEFT_VERY_HIGH_SPEED',
    size: '2.25 x 9',
    theoretical: '2.08'
  },
  {
    label: 'Thẳng - Tốc độ thấp',
    value: 'STRAIGHT_LOW_SPEED',
    size: '0.45 x 3',
    theoretical: '0.54'
  },
  {
    label: 'Thẳng - Tốc độ cao',
    value: 'STRAIGHT_HIGH_SPEED',
    size: '0.9 x 6',
    theoretical: '1.08'
  },
  {
    label: 'Thẳng - Tốc độ >= 100 km/h',
    value: 'STRAIGHT_VERY_HIGH_SPEED',
    size: '1.35 x 9',
    theoretical: '1.62'
  },
  {
    label: 'Phải - Tốc độ thấp',
    value: 'RIGHT_LOW_SPEED',
    size: '0.75 x 3',
    theoretical: '0.69'
  },
  {
    label: 'Phải - Tốc độ cao',
    value: 'RIGHT_HIGH_SPEED',
    size: '1.5 x 6',
    theoretical: '1.39'
  },
  {
    label: 'Phải - Tốc độ >= 100 km/h',
    value: 'RIGHT_VERY_HIGH_SPEED',
    size: '2.25 x 9',
    theoretical: '2.08'
  },
  {
    label: 'Trái-Thẳng - Tốc độ thấp',
    value: 'LEFT_STRAIGHT_LOW_SPEED',
    size: '1.05 x 3.2',
    theoretical: '0.96'
  },
  {
    label: 'Trái-Thẳng - Tốc độ cao',
    value: 'LEFT_STRAIGHT_HIGH_SPEED',
    size: '1.8 x 6',
    theoretical: '1.92'
  },
  {
    label: 'Trái-Thẳng - Tốc độ >= 100 km/h',
    value: 'LEFT_STRAIGHT_VERY_HIGH_SPEED',
    size: '2.7 x 9',
    theoretical: '2.88'
  },
  {
    label: 'Phải-Thẳng - Tốc độ thấp',
    value: 'RIGHT_STRAIGHT_LOW_SPEED',
    size: '1.05 x 3.2',
    theoretical: '0.96'
  },
  {
    label: 'Phải-Thẳng - Tốc độ cao',
    value: 'RIGHT_STRAIGHT_HIGH_SPEED',
    size: '1.8 x 6',
    theoretical: '3.54'
  },
  {
    label: 'Phải-Thẳng - Tốc độ >= 100 km/h',
    value: 'RIGHT_STRAIGHT_VERY_HIGH_SPEED',
    size: '2.7 x 9',
    theoretical: '5.31'
  },
  {
    label: 'Trái-Phải - Tốc độ thấp',
    value: 'LEFT_RIGHT_LOW_SPEED',
    size: '1.35 x 3.2',
    theoretical: '1.04'
  },
  {
    label: 'Trái-Phải - Tốc độ cao',
    value: 'LEFT_RIGHT_HIGH_SPEED',
    size: '2.7 x 6',
    theoretical: '3.66'
  },
  {
    label: 'Trái-Phải - Tốc độ >= 100 km/h',
    value: 'LEFT_RIGHT_VERY_HIGH_SPEED',
    size: '4.05 x 9',
    theoretical: '5.49'
  },
  {
    label: 'Trái-Phải-Thẳng - Tốc độ thấp',
    value: 'LEFT_RIGHT_STRAIGHT_LOW_SPEED',
    size: '1.35 x 3.2',
    theoretical: '1.35'
  },
  {
    label: 'Trái-Phải-Thẳng - Tốc độ cao',
    value: 'LEFT_RIGHT_STRAIGHT_HIGH_SPEED',
    size: '2.7 x 6',
    theoretical: '4.92'
  },
  {
    label: 'Trái-Phải-Thẳng - Tốc độ >= 100 km/h',
    value: 'LEFT_RIGHT_STRAIGHT_VERY_HIGH_SPEED',
    size: '4.05 x 9',
    theoretical: '7.38'
  }
];
