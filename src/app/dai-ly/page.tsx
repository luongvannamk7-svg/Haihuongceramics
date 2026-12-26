'use client'
import { useState } from 'react'
import { COMPANY } from '@/lib/company'
import { sendForm } from '@/lib/sendForm'
import Image from 'next/image'
import { MapPin, Phone, Check, Building2, Award, TrendingUp, Users } from 'lucide-react'
import { media } from '@/lib/media'

const dealers = [
  {
    id: 1,
    name: 'Showroom Hải Hương Ceramics',
    address: COMPANY.showroom,
    phone: '0399.925.882',
    region: 'Sơn La',
    isMain: true,
  },
  {
    id: 2,
    name: 'Vật Liệu Xây Dựng Đồng Nhàn',
    address: 'Sông Mã, Sơn La',
    phone: '',
    region: 'Sơn La',
    isMain: false,
  },
  {
    id: 3,
    name: 'Vật Liệu Xây Dựng Đính Huệ',
    address: 'Bắc Yên, Sơn La',
    phone: '',
    region: 'Sơn La',
    isMain: false,
  },
  {
    id: 4,
    name: 'Vật Liệu Xây Dựng Hanh Minh',
    address: 'Yên Châu, Sơn La',
    phone: '',
    region: 'Sơn La',
    isMain: false,
  },
  {
    id: 5,
    name: 'Vật Liệu Xây Dựng Nhật Tuyền',
    address: 'Ngã ba Tà Làng, Sơn La',
    phone: '',
    region: 'Sơn La',
    isMain: false,
  },
]

const benefits = [
  { icon: Award, title: 'Chiết Khấu Độc Quyền', desc: 'Giá đại lý ưu đãi, chiết khấu lên đến 25% so với giá lẻ tùy theo sản lượng' },
  { icon: TrendingUp, title: 'Hỗ Trợ Marketing', desc: 'Cung cấp catalog, banner, tư vấn trưng bày và hỗ trợ quảng cáo khu vực' },
  { icon: Building2, title: 'Đào Tạo Chuyên Sâu', desc: 'Đào tạo kiến thức sản phẩm, kỹ năng tư vấn và kỹ thuật thi công' },
  { icon: Users, title: 'Chính Sách Bảo Hành', desc: 'Hỗ trợ đổi trả, bảo hành sản phẩm trực tiếp từ nhà máy' },
]

export default function DealerPage() {
  const [form, setForm] = useState({ name: '', company: '', phone: '', email: '', city: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [failed, setFailed] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setFailed(false)
    const ok = await sendForm('/api/quote', { ...form, type: 'dealer' })
    setLoading(false)
    if (ok) setSent(true)
    else setFailed(true)
  }

  return (
    <main>
      {/* Hero */}
      <section className="relative bg-[#16292F] py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <Image src={media['kho.jpg']} alt="" fill className="object-cover" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center text-white">
          <p className="text-[#C7A97B] text-xs font-medium uppercase tracking-[0.3em] mb-3">Hệ Thống Phân Phối</p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Mạng Lưới Đại Lý</h1>
          <p className="text-gray-300 max-w-lg mx-auto">
            Hơn 30 đại lý phân phối tại Sơn La — tìm điểm bán gần bạn nhất để trải nghiệm trực tiếp sản phẩm Hải Hương Ceramics.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-[#1D4753] text-xs font-medium uppercase tracking-[0.3em] mb-2">Quyền Lợi</p>
            <h2 className="text-2xl font-bold text-[#16292F]">Lợi Ích Khi Trở Thành Đại Lý</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-[#EEF2F3] p-6 border border-[#C9D1D3]">
                <div className="w-11 h-11 bg-[#1D4753]/10 flex items-center justify-center mb-4">
                  <Icon size={22} className="text-[#1D4753]" />
                </div>
                <h3 className="font-semibold text-[#16292F] mb-2 text-sm">{title}</h3>
                <p className="text-xs text-[#4C6067] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dealer map/list */}
      <section className="py-16 bg-[#EEF2F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-[#1D4753] text-xs font-medium uppercase tracking-[0.3em] mb-2">Địa Điểm</p>
            <h2 className="text-2xl font-bold text-[#16292F]">Tìm Showroom Gần Bạn</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {dealers.map(dealer => (
              <div key={dealer.id} className={`bg-white border p-5 ${dealer.isMain ? 'border-[#1D4753]' : 'border-[#C9D1D3]'}`}>
                {dealer.isMain && (
                  <span className="inline-block bg-[#1D4753] text-white text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 mb-3">
                    Showroom chính
                  </span>
                )}
                <h3 className="font-semibold text-[#16292F] text-sm mb-3 leading-snug">{dealer.name}</h3>
                <div className="space-y-2 text-xs text-[#4C6067]">
                  <div className="flex gap-2">
                    <MapPin size={13} className="text-[#1D4753] shrink-0 mt-0.5" />
                    <span>{dealer.address}</span>
                  </div>
                  {dealer.phone && (
                    <div className="flex gap-2">
                      <Phone size={13} className="text-[#1D4753] shrink-0" />
                      <a href={`tel:${dealer.phone.replace(/\./g, '')}`} className="hover:text-[#1D4753] transition-colors">{dealer.phone}</a>
                    </div>
                  )}
                </div>
                <div className="mt-3 pt-3 border-t border-[#DDE3E4]">
                  <span className="text-[11px] text-[#4C6067] font-medium uppercase tracking-wide">Sơn La</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration form */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-[#1D4753] text-xs font-medium uppercase tracking-[0.3em] mb-2">Hợp Tác</p>
            <h2 className="text-2xl font-bold text-[#16292F]">Đăng Ký Trở Thành Đại Lý</h2>
            <p className="text-[#4C6067] mt-2 text-sm">Điền thông tin bên dưới, chúng tôi sẽ liên hệ tư vấn trong 24 giờ.</p>
          </div>

          {sent ? (
            <div className="text-center py-12 bg-[#EEF2F3] border border-[#C9D1D3]">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check size={28} className="text-green-600" />
              </div>
              <h3 className="font-bold text-[#16292F] mb-2">Đăng ký thành công!</h3>
              <p className="text-sm text-[#4C6067]">Chúng tôi sẽ liên hệ lại trong vòng 24 giờ làm việc.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-[#EEF2F3] border border-[#C9D1D3] p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-[#16292F] mb-1.5">Họ và tên <span className="text-red-500">*</span></label>
                  <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Nguyễn Văn A" className="w-full border border-[#C9D1D3] bg-white px-3 py-2.5 text-sm focus:outline-none focus:border-[#1D4753]" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#16292F] mb-1.5">Tên công ty / Cửa hàng <span className="text-red-500">*</span></label>
                  <input required value={form.company} onChange={e => setForm(f => ({ ...f, company: e.target.value }))} placeholder="Công ty TNHH..." className="w-full border border-[#C9D1D3] bg-white px-3 py-2.5 text-sm focus:outline-none focus:border-[#1D4753]" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-[#16292F] mb-1.5">Số điện thoại <span className="text-red-500">*</span></label>
                  <input required type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="0901.234.567" className="w-full border border-[#C9D1D3] bg-white px-3 py-2.5 text-sm focus:outline-none focus:border-[#1D4753]" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#16292F] mb-1.5">Email <span className="text-red-500">*</span></label>
                  <input required type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="email@company.vn" className="w-full border border-[#C9D1D3] bg-white px-3 py-2.5 text-sm focus:outline-none focus:border-[#1D4753]" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#16292F] mb-1.5">Khu vực kinh doanh <span className="text-red-500">*</span></label>
                <input required value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} placeholder="Mộc Châu, Mai Sơn, Thuận Châu..." className="w-full border border-[#C9D1D3] bg-white px-3 py-2.5 text-sm focus:outline-none focus:border-[#1D4753]" />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#16292F] mb-1.5">Giới thiệu thêm về doanh nghiệp</label>
                <textarea rows={4} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} placeholder="Kinh nghiệm kinh doanh, diện tích showroom, địa chỉ cụ thể..." className="w-full border border-[#C9D1D3] bg-white px-3 py-2.5 text-sm focus:outline-none focus:border-[#1D4753] resize-none" />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#1D4753] hover:bg-[#0F2E37] disabled:opacity-60 text-white py-3.5 font-semibold text-sm transition-colors"
              >
                {loading ? 'Đang gửi...' : 'Gửi Đơn Đăng Ký'}
              </button>
              {failed && (
                <p role="alert" className="text-sm text-[#16292F]">
                  Chưa gửi được. Bạn gọi <a href="tel:0399925882" className="font-semibold underline">0399.925.882</a> hoặc <a href="https://zalo.me/0399925882" target="_blank" rel="noopener noreferrer" className="font-semibold underline">nhắn Zalo</a> giúp chúng tôi nhé.
                </p>
              )}
            </form>
          )}
        </div>
      </section>
    </main>
  )
}
