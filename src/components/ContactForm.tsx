'use client'
import { useState } from 'react'
import { COMPANY } from '@/lib/company'
import { sendForm } from '@/lib/sendForm'
import { media } from '@/lib/media'

const field = { boxSizing: 'border-box', width: '100%', height: 52, padding: '0 14px', font: 'inherit', background: '#FFFFFF', border: '1.5px solid #7D9197', borderRadius: 2 } as const
const label = { display: 'block', fontWeight: 600, marginBottom: 6 } as const

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    setStatus('sending')
    const ok = await sendForm('/api/contact', { name: d.get('name'), phone: d.get('phone'), message: d.get('message') })
    setStatus(ok ? 'sent' : 'failed')
  }

  return (
    <section id="lien-he" className="sec" style={{ padding: '64px 0' }}>
      <div className="w two" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 72 }}>
        <div>
          <h2 style={{ fontSize: 42, lineHeight: 1.12, color: '#1D4753' }}>Cần tư vấn chọn mẫu?</h2>
          <p style={{ margin: '16px 0 0', fontSize: 18 }}>Gọi, nhắn Zalo hoặc để lại số, chúng tôi liên hệ lại.</p>
          <p style={{ margin: '20px 0 0' }}><a href={`tel:${COMPANY.phone}`} style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: 40, textDecoration: 'none' }}>{COMPANY.phoneText}</a></p>
          <p style={{ margin: '4px 0 0' }}><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></p>
          <img src={media['showroom-trong.jpg']} alt="Bên trong showroom: tường trưng bày gạch mẫu và các mẫu lavabo" loading="lazy" style={{ display: 'block', width: '100%', aspectRatio: '5 / 2', objectFit: 'cover', objectPosition: '50% 60%', marginTop: 28 }} />
        </div>
        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div><label htmlFor="ten" style={label}>Tên của bạn</label><input id="ten" name="name" required autoComplete="name" style={field} /></div>
          <div><label htmlFor="sdt" style={label}>Số điện thoại</label><input id="sdt" name="phone" type="tel" required autoComplete="tel" style={field} /></div>
          <div><label htmlFor="nd" style={label}>Bạn cần gì? (mã gạch, diện tích, phòng nào)</label><textarea id="nd" name="message" required rows={3} style={{ ...field, height: 'auto', padding: '12px 14px', resize: 'vertical' }} /></div>
          <button type="submit" disabled={status === 'sending'} style={{ minHeight: 52, background: '#1D4753', color: '#FFFFFF', border: 0, borderRadius: 2, fontWeight: 600 }}>{status === 'sending' ? 'Đang gửi…' : 'Gửi lời nhắn'}</button>
          <div role="status">
            {status === 'sent' && <p style={{ margin: 0, fontWeight: 600 }}>Đã nhận lời nhắn. Chúng tôi sẽ gọi lại cho bạn.</p>}
            {status === 'failed' && <p style={{ margin: 0 }}>Lời nhắn chưa gửi được. Bạn gọi <a href={`tel:${COMPANY.phone}`}>{COMPANY.phoneText}</a> hoặc <a href={COMPANY.zalo} target="_blank" rel="noopener">nhắn Zalo</a> giúp chúng tôi nhé.</p>}
          </div>
        </form>
      </div>
    </section>
  )
}
