import { ImageResponse } from 'next/og';

export const alt = 'Hari Om, Backend Engineer. 496 merged pull requests in 10 months.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const bars = [9, 16, 29, 80, 98, 79, 55, 107];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#0b0c0a', color: '#eceae2', padding: 72, fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 30, fontWeight: 700 }}>
          <div style={{ width: 54, height: 54, borderRadius: 16, background: '#c8f24a', color: '#10130a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30 }}>H</div>
          Hari Om
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 82, fontWeight: 800, lineHeight: 1, letterSpacing: -3 }}>
            <span>Backend engineer</span>
            <span>who ships,</span>
            <span style={{ color: '#c8f24a' }}>then keeps it running.</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 230 }}>
            {bars.map((b, i) => (
              <div key={i} style={{ width: 28, height: `${(b / 107) * 100}%`, borderRadius: 6, background: b === 107 ? '#c8f24a' : '#4a4c44' }} />
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 28, color: '#a5a497' }}>496 merged pull requests in 10 months · TypeScript, Go, PostgreSQL</div>
      </div>
    ),
    size,
  );
}
