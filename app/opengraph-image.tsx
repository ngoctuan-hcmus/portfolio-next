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
          justifyContent: 'space-between',
          padding: 76,
          background: '#FFF8ED',
          color: '#1B1A18',
          borderTop: '12px solid #1D62E0',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              width: 48,
              height: 4,
              background: '#1D62E0',
            }}
          />
          <div style={{ fontSize: 26, fontWeight: 700, color: '#1D62E0' }}>
            PORTFOLIO · VẬT LÝ TIN HỌC · HCMUS
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 78, fontWeight: 700, color: '#2273F3' }}>
            NGUYỄN NGỌC TUẤN
          </div>
          <div style={{ fontSize: 34, marginTop: 18, color: '#57524B' }}>
            Trường Đại học Khoa học tự nhiên, ĐHQG-HCM · Mô phỏng, Nhúng &amp; Web
          </div>
        </div>

        <div style={{ fontSize: 24, color: '#57524B' }}>
          github.com/ngoctuan-hcmus · PHY10615
        </div>
      </div>
    ),
    size,
  );
}