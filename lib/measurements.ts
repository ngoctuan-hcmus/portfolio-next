export type MeasurementSeries = {
  id: 'lm35' | 'ldr';
  label: string;
  unit: string;
  points: number[];
};

export const measurementSeries: MeasurementSeries[] = [
  {
    id: 'lm35',
    label: 'LM35 · Nhiệt độ',
    unit: '°C',
    points: [26.1, 26.4, 27.0, 28.2, 29.8, 31.5, 33.1, 34.0, 34.2, 33.6, 32.1, 30.4, 28.9],
  },
  {
    id: 'ldr',
    label: 'LDR · Cường độ sáng',
    unit: 'lux',
    points: [180, 210, 295, 420, 560, 690, 740, 710, 620, 490, 350, 240, 195],
  },
];