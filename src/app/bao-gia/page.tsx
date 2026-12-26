'use client'
import { useState } from 'react'
import { Check, Phone, Mail, Clock, ArrowRight } from 'lucide-react'

const productCategories = [
  'Gạch Ốp Lát',
  'Ngói PRIME',
  'Bồn Cầu Roy',
  'Lavabo Roy',
  'Sen & Sen Cây Roy',
  'Vòi Chậu Roy',
]

export default function QuotePage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    projectType: '',
    area: '',
    categories: [] as string[],
    budget: '',
    message: '',
  })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const toggleCategory = (cat: string) => {
    setForm(f => ({
      ...f,
      categories: f.categories.includes(cat)
        ? f.categories.filter(c => c !== cat)
        : [...f.categories, cat],
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, type: 'quote' }),
      })
      setSent(true)
    } catch {
      setSent(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="bg-[#EEF2F3] min-h-screen">
      {/* Header */}
      <div className="bg-[#16292F] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center text-white">
          <p className="text-[#1D4753] text-xs font-medium uppercase tracking-[0.3em] mb-3">Miễn Phí</p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">Yêu Cầu Báo Giá</h1>
          <p className="text-gray-300 text-sm max-w-lg mx-auto">
            Điền thông tin công trình, chúng tôi sẽ gửi báo giá chi tiết trong vòng 2 giờ làm việc.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 grid lg:grid-cols-3 gap-10">
        {/* Left: contact info */}
        <div className="space-y-6 lg:order-2">
          <div className="bg-white border border-[#C9D1D3] p-6">
            <h3 className="font-bold text-[#16292F] mb-4 text-sm">Liên Hệ Trực Tiếp</h3>
            <div className="space-y-4">
              {[
                { icon: Phone, label: 'Hotline / Zalo', value: '0399.925.882', href: 'tel:0399925882' },
                { icon: Mail, label: 'Email', value: 'info@haihuongceramics.com', href: 'mailto:info@haihuongceramics.com' },
                { icon: Clock, label: 'Giờ làm việc', value: 'T2–T7: 8:00 – 17:30', href: undefined },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex gap-3">
                  <div className="w-8 h-8 bg-[#1D4753]/10 flex items-center justify-center shrink-0">
                    <Icon size={15} className="text-[#1D4753]" />
                  </div>
                  <div>
                    <p className="text-[10px] text-[#4C6067] font-medium">{label}</p>
                    {href ? (
                      <a href={href} className="text-xs text-[#16292F] hover:text-[#1D4753] transition-colors font-medium">{value}</a>
                    ) : (
                      <p className="text-xs text-[#16292F] font-medium">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#1D4753] p-6 text-white">
            <h3 className="font-bold mb-3 text-sm">Cam Kết Của Chúng Tôi</h3>
            <ul className="space-y-2 text-xs text-white/90">
              {[
                'Báo giá chi tiết trong 2 giờ',
                'Tư vấn miễn phí tại showroom',
                'So sánh vật liệu trực tiếp',
                'Hỗ trợ đo đạc công trình',
                'Bảo hành sản phẩm 12 tháng',
              ].map(item => (
                <li key={item} className="flex items-center gap-2">
                  <Check size={13} className="shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: form */}
        <div className="lg:col-span-2 lg:order-1">
          {sent ? (
            <div className="bg-white border border-[#C9D1D3] p-12 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                <Check size={36} className="text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-[#16292F] mb-3">Gửi Thành Công!</h2>
              <p className="text-[#4C6067] mb-6 text-sm max-w-sm mx-auto">
                Chúng tôi đã nhận được yêu cầu của bạn. Chuyên viên tư vấn sẽ liên hệ trong vòng 2 giờ làm việc.
              </p>
              <a
                href="/san-pham"
                className="inline-flex items-center gap-2 bg-[#1D4753] text-white px-6 py-3 text-sm font-semibold hover:bg-[#0F2E37] transition-colors"
              >
                Khám Phá Thêm Sản Phẩm <ArrowRight size={15} />
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-[#C9D1D3] p-8 space-y-6">
              <h2 className="font-bold text-[#16292F] text-lg">Thông Tin Yêu Cầu</h2>

              {/* Contact info */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-[#16292F] mb-1.5">Họ và tên <span className="text-red-500">*</span></label>
                  <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Nguyễn Văn A" className="w-full border border-[#C9D1D3] px-3 py-2.5 text-sm focus:outline-none focus:border-[#1D4753]" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#16292F] mb-1.5">Số điện thoại <span className="text-red-500">*</span></label>
                  <input required type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="0901.234.567" className="w-full border border-[#C9D1D3] px-3 py-2.5 text-sm focus:outline-none focus:border-[#1D4753]" />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-[#16292F] mb-1.5">Email</label>
                  <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="email@example.com" className="w-full border border-[#C9D1D3] px-3 py-2.5 text-sm focus:outline-none focus:border-[#1D4753]" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#16292F] mb-1.5">Loại công trình</label>
                  <select value={form.projectType} onChange={e => setForm(f => ({ ...f, projectType: e.target.value }))} className="w-full border border-[#C9D1D3] px-3 py-2.5 text-sm focus:outline-none focus:border-[#1D4753] bg-white">
                    <option value="">Chọn loại công trình</option>
                    {['Biệt thự / Nhà ở', 'Căn hộ chung cư', 'Khách sạn / Resort', 'Văn phòng / Thương mại', 'Nhà hàng / F&B', 'Khác'].map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>

              {/* Product categories */}
              <div>
                <label className="block text-xs font-medium text-[#16292F] mb-2.5">Sản phẩm cần báo giá <span className="text-red-500">*</span></label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {productCategories.map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => toggleCategory(cat)}
                      className={`text-xs py-2.5 px-3 border text-left transition-colors ${
                        form.categories.includes(cat)
                          ? 'bg-[#1D4753] text-white border-[#1D4753]'
                          : 'bg-white text-[#4C6067] border-[#C9D1D3] hover:border-[#1D4753]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-[#16292F] mb-1.5">Diện tích cần thi công (m²)</label>
                  <input type="number" min="0" value={form.area} onChange={e => setForm(f => ({ ...f, area: e.target.value }))} placeholder="Ví dụ: 150" className="w-full border border-[#C9D1D3] px-3 py-2.5 text-sm focus:outline-none focus:border-[#1D4753]" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#16292F] mb-1.5">Ngân sách dự kiến</label>
                  <select value={form.budget} onChange={e => setForm(f => ({ ...f, budget: e.target.value }))} className="w-full border border-[#C9D1D3] px-3 py-2.5 text-sm focus:outline-none focus:border-[#1D4753] bg-white">
                    <option value="">Chọn ngân sách</option>
                    {['Dưới 50 triệu', '50 – 100 triệu', '100 – 300 triệu', '300 – 500 triệu', 'Trên 500 triệu'].map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#16292F] mb-1.5">Ghi chú thêm</label>
                <textarea rows={4} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} placeholder="Mô tả thêm về yêu cầu thiết kế, phong cách mong muốn, hoặc câu hỏi cụ thể..." className="w-full border border-[#C9D1D3] px-3 py-2.5 text-sm focus:outline-none focus:border-[#1D4753] resize-none" />
              </div>

              <button
                type="submit"
                disabled={loading || form.categories.length === 0}
                className="w-full bg-[#1D4753] hover:bg-[#0F2E37] disabled:opacity-60 disabled:cursor-not-allowed text-white py-4 font-semibold text-sm transition-colors flex items-center justify-center gap-2"
              >
                {loading ? 'Đang gửi...' : (<>Gửi Yêu Cầu Báo Giá <ArrowRight size={16} /></>)}
              </button>
              <p className="text-center text-[11px] text-[#4C6067]">* Vui lòng chọn ít nhất một danh mục sản phẩm</p>
            </form>
          )}
        </div>
      </div>
    </main>
  )
}
