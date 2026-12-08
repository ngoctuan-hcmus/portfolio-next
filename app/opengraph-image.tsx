import { ImageResponse } from 'next/og';

export const alt = 'Nguyễn Ngọc Tuấn – Portfolio';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 80,
          background: '#FAF9F6',
          color: '#111110',
        }}
      >
        <div style={{ fontSize: 28, color: '#B44314' }}>Portfolio v3 · Next.js</div>
        <div style={{ fontSize: 88, fontWeight: 700, marginTop: 16 }}>Nguyễn Ngọc Tuấn</div>
        <div style={{ fontSize: 34, marginTop: 24, color: '#57534e' }}>
          Vật lý tin học · Trường Đại học Khoa học tự nhiên, ĐHQG-HCM
        </div>
      </div>
    ),
    size,
  );
}