'use client'
import { useState } from 'react'
import { COMPANY } from '@/lib/company'
import { sendForm } from '@/lib/sendForm'
import { Phone, Mail, MapPin, Clock, Check } from 'lucide-react'
import { media } from '@/lib/media'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [failed, setFailed] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setFailed(false)
    const ok = await sendForm('/api/contact', form)
    setLoading(false)
    if (ok) setSent(true)
    else setFailed(true)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-12">
        <p className="text-[#1D4753] text-xs font-medium uppercase tracking-[0.3em] mb-2">Liên Hệ</p>
        <h1 className="text-3xl font-bold text-[#16292F]">Hỗ Trợ & Tư Vấn</h1>
        <p className="text-[#4C6067] mt-3 max-w-xl mx-auto">Đội ngũ tư vấn của Hải Hương Ceramics sẵn sàng hỗ trợ mọi yêu cầu về gạch ốp lát và thiết bị vệ sinh tại Sơn La – Mộc Châu</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Contact info */}
        <div className="space-y-6">
          <div className="bg-white border border-[#C9D1D3] rounded-sm p-6">
            <h2 className="font-bold text-[#16292F] mb-5">Thông Tin Liên Hệ</h2>
            <div className="space-y-5">
              {[
                { icon: MapPin, label: 'Showroom', value: COMPANY.showroom, href: COMPANY.showroomMap },
                { icon: MapPin, label: 'Tổng kho', value: COMPANY.warehouse, href: COMPANY.warehouseMap },
                { icon: Phone, label: 'Hotline / Zalo', value: '0399.925.882', href: 'tel:0399925882' },
                { icon: Mail, label: 'Email', value: 'info@haihuongceramics.com', href: 'mailto:info@haihuongceramics.com' },
                { icon: Clock, label: 'Giờ làm việc', value: COMPANY.hours },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex gap-4">
                  <div className="w-10 h-10 bg-[#1D4753]/10 rounded-sm flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-[#1D4753]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#4C6067] font-medium mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} className="text-sm text-[#16292F] hover:text-[#1D4753] transition-colors">{value}</a>
                    ) : (
                      <p className="text-sm text-[#16292F]">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <a href={COMPANY.showroomMap} target="_blank" rel="noopener noreferrer" className="block bg-white border border-[#C9D1D3]">
            <img src={media['showroom2.jpg']} alt="Mặt tiền showroom Hải Hương" className="w-full aspect-video object-cover object-[50%_89%]" />
            <span className="block p-4 text-sm font-semibold text-[#1D4753]">Chỉ đường đến showroom trên Google Maps</span>
          </a>
        </div>

        {/* Form */}
        <div className="bg-white border border-[#C9D1D3] rounded-sm p-6">
          <h2 className="font-bold text-[#16292F] mb-5">Gửi Yêu Cầu Tư Vấn</h2>

          {sent ? (
            <div className="text-center py-10">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check size={28} className="text-green-600" />
              </div>
              <h3 className="font-bold text-[#16292F] mb-2">Gửi thành công!</h3>
              <p className="text-sm text-[#4C6067]">Chúng tôi sẽ liên hệ lại trong vòng 30 phút.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#16292F] mb-1.5">Họ và tên <span className="text-red-500">*</span></label>
                <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Nguyễn Văn A" className="w-full border border-[#C9D1D3] rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-[#1D4753]" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#16292F] mb-1.5">Số điện thoại <span className="text-red-500">*</span></label>
                  <input required type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="0901.234.567" className="w-full border border-[#C9D1D3] rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-[#1D4753]" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#16292F] mb-1.5">Email</label>
                  <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="email@example.com" className="w-full border border-[#C9D1D3] rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-[#1D4753]" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#16292F] mb-1.5">Nội dung tư vấn <span className="text-red-500">*</span></label>
                <textarea required rows={5} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} placeholder="Mô tả yêu cầu của bạn: diện tích, phong cách, ngân sách..." className="w-full border border-[#C9D1D3] rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-[#1D4753] resize-none" />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#1D4753] hover:bg-[#0F2E37] disabled:opacity-60 text-white py-3.5 font-semibold text-sm transition-colors"
              >
                {loading ? 'Đang gửi...' : 'Gửi Yêu Cầu Tư Vấn'}
              </button>
              {failed && (
                <p role="alert" className="text-sm text-[#16292F]">
                  Chưa gửi được. Bạn gọi <a href="tel:0399925882" className="font-semibold underline">0399.925.882</a> hoặc <a href="https://zalo.me/0399925882" target="_blank" rel="noopener noreferrer" className="font-semibold underline">nhắn Zalo</a> giúp chúng tôi nhé.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
