'use client'
import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { COMPANY } from '@/lib/company'
import { media } from '@/lib/media'

const links = [
  ['Sản phẩm', '/san-pham'],
  ['Công trình', '/du-an'],
  ['Tính gạch, ngói', '/#tinh-gach'],
  ['Đại lý', '/dai-ly'],
  ['Blog', '/blog'],
  ['Liên hệ', '/lien-he'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="hh" style={{ position: 'sticky', top: 0, zIndex: 40, background: '#FFFFFF', borderBottom: '1px solid #DDE3E4' }}>
      <div className="w top" style={{ display: 'flex', alignItems: 'center', gap: 32, minHeight: 84 }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', marginRight: 'auto' }}>
          <img src={media['logomark.png']} alt="" width={52} height={53} style={{ width: 52, height: 53 }} />
          <span style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: 'clamp(16px, 4.4vw, 20px)', whiteSpace: 'nowrap', lineHeight: 1.15, color: '#1D4753' }}>Hải Hương<br />Ceramics</span>
        </Link>
        <nav className="nav" aria-label="Menu chính" style={{ display: 'flex', gap: 28, fontWeight: 500 }}>
          {links.map(([t, h]) => <Link key={h} href={h} style={{ textDecoration: 'none', whiteSpace: 'nowrap' }}>{t}</Link>)}
        </nav>
        <a className="tel" href={`tel:${COMPANY.phone}`} style={{ fontWeight: 700, textDecoration: 'none', fontSize: 18 }}>{COMPANY.phoneText}</a>
        <a className="zalo" href={COMPANY.zalo} target="_blank" rel="noopener" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 48, padding: '0 20px', background: '#1D4753', color: '#FFFFFF', fontWeight: 600, textDecoration: 'none', borderRadius: 2, whiteSpace: 'nowrap' }}>Nhắn Zalo</a>
        <button type="button" className="burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu-dt" aria-label={open ? 'Đóng menu' : 'Mở menu'}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <nav id="menu-dt" className="menu" aria-label="Menu điện thoại">
          {links.map(([t, h]) => <Link key={h} href={h} onClick={() => setOpen(false)}>{t}</Link>)}
        </nav>
      )}
    </header>
  )
}
