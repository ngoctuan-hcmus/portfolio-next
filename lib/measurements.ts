export type MeasurementSeries = {
  id: 'lm35' | 'ldr';
  label: string;
  channel: string;
  unit: string;
  note: string;
  timestamps: string[];
  points: number[];
};

const HOURLY_TIMESTAMPS = [
  '08:00',
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
  '19:00',
  '20:00',
];

export const measurementSeries: MeasurementSeries[] = [
  {
    id: 'lm35',
    label: 'LM35 · Nhiệt độ',
    channel: 'CH1 · LM35DZ',
    unit: '°C',
    note: 'Cảm biến nhiệt độ gắn cạnh bo mạch công suất',
    timestamps: HOURLY_TIMESTAMPS,
    points: [26.1, 26.4, 27.0, 28.2, 29.8, 31.5, 33.1, 34.0, 34.2, 33.6, 32.1, 30.4, 28.9],
  },
  {
    id: 'ldr',
    label: 'LDR · Cường độ sáng',
    channel: 'CH2 · LDR-GL5528',
    unit: 'lux',
    note: 'Quang trở đo ánh sáng tự nhiên bàn làm việc',
    timestamps: HOURLY_TIMESTAMPS,
    points: [180, 210, 295, 420, 560, 690, 740, 710, 620, 490, 350, 240, 195],
  },
];