import type { Metadata } from 'next'
import { COMPANY } from '@/lib/company'
import { media } from '@/lib/media'

export const metadata: Metadata = {
  title: 'Công trình | Hải Hương Ceramics',
  description: 'Trường học, khu nghỉ dưỡng và spa tại Sơn La đã dùng gạch, ngói và thiết bị vệ sinh do Hải Hương cung cấp.',
}

/** Thêm công trình mới: chép một khối bên dưới, ảnh đặt trong thư mục public/du-an. */
const projects: { name: string; supplied: string; photos: string[][] }[] = [
  {
    name: 'Phoenix Spa & Wellness',
    supplied: 'Gạch, thiết bị vệ sinh và điện nước',
    photos: [
      [media['phoenix.jpg'], 'Hồ bơi ốp lát ô vuông xanh rêu và đen trước tòa nhà trắng mái gỗ'],
      [media['phoenix-2.jpg'], 'Phòng tắm ốp đá xám với bồn tắm và chậu đá'],
      [media['phoenix-3.jpg'], 'Lối đi lát gạch cạnh hồ bơi'],
      [media['phoenix-4.jpg'], 'Hành lang lát gạch ca rô đen trắng'],
    ],
  },
  {
    name: 'Ikigai Retreat',
    supplied: 'Ngói Kobeco và thiết bị điện nước',
    photos: [
      [media['ikigai.jpg'], 'Các căn nhà tường trắng lợp ngói màu ghi đen quanh sân lát đá'],
      [media['ikigai-2.jpg'], 'Dãy nhà lợp ngói ghi đen trong thung lũng lúc bình minh'],
      [media['ikigai-3.jpg'], 'Mái ngói ghi đen nhìn từ trên cao'],
    ],
  },
  {
    name: 'Vigolando Resort, Vân Hồ',
    supplied: 'Toàn bộ gạch',
    photos: [
      [media['vigolando.jpg'], 'Phòng nghỉ với giường lớn, sàn sáng bóng và cửa kính nhìn ra đồi'],
      [media['vigolando-2.jpg'], 'Phòng nghỉ nhìn vào phòng tắm kính, sàn lát gạch sáng'],
    ],
  },
  {
    name: 'Trường liên cấp Yên Sơn',
    supplied: 'Toàn bộ gạch',
    photos: [],
  },
  {
    name: 'Trường liên cấp Chiềng Sơn',
    supplied: 'Toàn bộ gạch',
    photos: [],
  },
]

export default function ProjectsPage() {
  return (
    <main className="hh">
      <div className="w" style={{ paddingTop: 56, paddingBottom: 80 }}>
        <h1 style={{ fontSize: 48, lineHeight: 1.1, color: '#1D4753' }}>Công trình Hải Hương đã cung cấp vật liệu</h1>
        <p style={{ margin: '16px 0 0', fontSize: 18 }}>Trường học, khu nghỉ dưỡng và spa tại Sơn La.</p>
        {projects.map((p) => (
          <section key={p.name} style={{ marginTop: 56 }}>
            <h2 style={{ fontSize: 30, lineHeight: 1.2, color: '#1D4753' }}>{p.name}</h2>
            <p style={{ margin: '4px 0 20px', color: '#4C6067' }}>Hải Hương cung cấp: {p.supplied.charAt(0).toLowerCase() + p.supplied.slice(1)}</p>
            {p.photos.length > 0 && <div className="du-an" data-count={p.photos.length}>
              {p.photos.map(([src, alt]) => <img key={src} src={src} alt={alt} loading="lazy" />)}
            </div>}
          </section>
        ))}
        <section style={{ marginTop: 72, padding: 32, background: '#EEF2F3', display: 'flex', flexWrap: 'wrap', gap: '20px 32px', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 style={{ fontSize: 28, lineHeight: 1.2, color: '#1D4753' }}>Bạn đang chuẩn bị làm công trình?</h2>
          <a href={COMPANY.zalo} target="_blank" rel="noopener" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 52, padding: '0 24px', background: '#1D4753', color: '#FFFFFF', fontWeight: 600, textDecoration: 'none', borderRadius: 2 }}>Nhắn Zalo để được tư vấn</a>
        </section>
      </div>
    </main>
  )
}
