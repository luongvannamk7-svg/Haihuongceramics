import { COMPANY } from '@/lib/company'

/** Thanh Gọi / Zalo cố định dưới màn hình điện thoại. */
export default function FloatingButtons() {
  return (
    <div className="hh bar" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', background: '#FFFFFF', borderTop: '1px solid #C9D1D3' }}>
      <a href={`tel:${COMPANY.phone}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 56, fontWeight: 700, textDecoration: 'none' }}>Gọi ngay</a>
      <a href={COMPANY.zalo} target="_blank" rel="noopener" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 56, fontWeight: 700, textDecoration: 'none', background: '#C7A97B', color: '#16292F' }}>Nhắn Zalo</a>
    </div>
  )
}
