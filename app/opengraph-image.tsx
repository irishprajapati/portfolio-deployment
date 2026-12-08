import { ImageResponse } from 'next/og';

export const alt = 'Irish Prajapati — Backend Developer, Nepal';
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
          background: '#0B1020',
          padding: '72px',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -180,
            right: -120,
            width: 620,
            height: 620,
            borderRadius: 999,
            background: 'radial-gradient(circle, rgba(110,231,249,0.20), rgba(11,16,32,0))',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -220,
            left: -140,
            width: 560,
            height: 560,
            borderRadius: 999,
            background: 'radial-gradient(circle, rgba(255,180,84,0.16), rgba(11,16,32,0))',
          }}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              background: '#6EE7F9',
              display: 'flex',
            }}
          />
          <div
            style={{
              fontSize: 20,
              letterSpacing: 6,
              color: '#6EE7F9',
              textTransform: 'uppercase',
            }}
          >
            follow one request
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 92, lineHeight: 1, color: '#FFFFFF', letterSpacing: -2 }}>
            Irish Prajapati
          </div>
          <div style={{ fontSize: 34, color: '#93A1BF' }}>Backend Developer · Nepal</div>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 14 }}>
            {['API', 'SERVICE', 'POSTGRESQL'].map((layer, index) => (
              <div
                key={layer}
                style={{
                  display: 'flex',
                  padding: '10px 18px',
                  border: `1px solid ${index === 1 ? '#FFB454' : '#2A3A5E'}`,
                  color: index === 1 ? '#FFB454' : '#C6D2E8',
                  fontSize: 18,
                  letterSpacing: 3,
                }}
              >
                {layer}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 22, color: '#93A1BF' }}>prajapatiirish.com.np</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
