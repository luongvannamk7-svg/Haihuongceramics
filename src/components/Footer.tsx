import Link from 'next/link'
import { COMPANY } from '@/lib/company'

export default function Footer() {
  return (
    <footer className="hh" style={{ background: '#FFFFFF', borderTop: '1px solid #DDE3E4', padding: '28px 0' }}>
      <div className="w" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 28px', fontSize: 15, color: '#4C6067' }}>
        <span style={{ marginRight: 'auto' }}>© 2026 Công ty TNHH Hải Hương Mộc Châu, 20 năm kinh nghiệm</span>
        <Link href="/san-pham">Sản phẩm</Link>
        <Link href="/du-an">Công trình</Link>
        <Link href="/lien-he">Liên hệ</Link>
        <a href={COMPANY.facebook} target="_blank" rel="noopener">Facebook</a>
      </div>
    </footer>
  )
}
