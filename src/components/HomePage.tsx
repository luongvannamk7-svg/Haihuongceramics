'use client'
import { Component, type ChangeEvent } from 'react'
import ContactForm from './ContactForm'
import { media, pic } from '@/lib/media'

type Ev = ChangeEvent<HTMLInputElement | HTMLSelectElement>

const TILES = [
['hm63011','Hoàn Mỹ 63011','60×60','vân đá xanh','hm63011.jpg'],
['p39003','Prime 39003','60×60','vân mây xám trắng','p39003.jpg'],
['ttc66204','TTC 66204','60×60','vân gỗ ghép','ttc66204.jpg'],
['p9635','Prime 9635','30×30','bông cổ điển','p9635.jpg'],
['hm33054','Hoàn Mỹ 33054','80×80','vân đá xanh xám','hm33054.jpg'],
['p39001','Prime 39001','60×60','vân mây vàng','p39001.jpg'],
['p45e03','Prime 45E03','60×60','đen vân trắng','p45e03.jpg'],
['hm33056','Hoàn Mỹ 33056','80×80','vân đá trắng xám','hm33056.jpg'],
['p61009','Prime 61009','60×60','vân gỗ sáng','p61009.jpg'],
['p9638','Prime 9638','30×30','bông đen trắng','p9638.jpg'],
['p22027','Prime 22027','60×60','vân gỗ xám xanh','p22027.jpg'],
['p2892','Prime 2892','50×50','đỏ gạch, giả gỗ ghép','p2892.jpg'],
['p9006','Prime 9006','60×60','vân đá xám','p9006.jpg'],
['ttc88037','TTC 88037','80×80','xám ánh tím','ttc88037.jpg'],
['p39009','Prime 39009','60×60','vân đá xám đậm','p39009.jpg'],
['p2710','Prime 2710','30×30','hoa cánh đen trắng','p2710.jpg'],
['hm37018','Hoàn Mỹ 37018','60×60','vân gỗ nâu','hm37018.jpg'],
['ttc66034','TTC 66034','60×60','vân đá xám nhạt','ttc66034.jpg'],
['p2374','Prime 2374','30×30','giả sỏi trắng đỏ xanh','p2374.jpg'],
['ttc66026','TTC 66026','60×60','vân đá nâu','ttc66026.jpg'],
['p9702','Prime 9702','30×30','kem hồng','p9702.jpg'],
['p9212','Prime 9212','30×30','giả sỏi xanh xám','p9212.jpg'],
['p22015','Prime 22015','60×60','xám xi măng, mặt mờ','p22015.jpg']
].map(([id,name,size,look,b]) => ({ id, name, size, look, src: pic(b), label: 'Gạch ' + name + ', ' + size + ' cm, ' + look }));
const T: Record<string, (typeof TILES)[number]> = Object.fromEntries(TILES.map((t) => [t.id, t]));
const WALL: [string, number][] = [['hm63011',2],['p9635',2],['p39003',2],['p61009',2],['p45e03',2],['p2374',1],['p9702',1],['p2710',1],['p9212',1]];
const BATHS = [
['Bồn cầu 1 khối Roy','ROY-2619-X-S','bc2619.jpg'],
['Bồn cầu 1 khối Roy','ROY-1493X-S','bc1493.jpg'],
['Bồn cầu thông minh Mogen','MG-LS 2305','bcmogen.jpg'],
['Lavabo treo tường Roy','R-5600B','lv5600b.jpg'],
['Lavabo treo tường Roy','5600C','lv5600c.jpg'],
['Sen cây Roy','SC-XC1015','sc1015.jpg'],
['Sen tắm Roy','ROY-10008','sen10008.jpg'],
['Vòi lavabo Roy','20L1','voi20l1.jpg']
].map(([t,c,b]) => ({ t, c, src: pic(b) }));
const ROOFS = [
['Hera đỏ 08.06.101','#D8401F','hera_red.jpg'],
['Hera ghi xám 08.06.108','#5B5F5C','hera_grey.jpg'],
['Hera xanh dương 08.06.118','#3B5DB8','hera_blue.jpg'],
['Planio ghi đen','#3D3E41','planio.jpg']
].map(([n,hex,b]) => ({ n, hex, src: pic(b) }));
const SIZES: [string, string, number][] = [['Tất cả','',0],['30×30','30×30',15],['50×50','50×50',25],['60×60','60×60',30],['80×80','80×80',40]];

export default class HomePage extends Component {
  state = { sel: 'hm63011', big: '', size: '', all: false, area: '40', waste: '5', roof: 0, mode: 'gach', rarea: '100', rtype: 'hera', rwaste: '0', ridge: '', edge: '', copied: false, playing: false }
  vid: HTMLVideoElement | null = null
  held = false
  io: IntersectionObserver | null = null
  setVid = (el: HTMLVideoElement | null) => { this.vid = el }

  componentDidMount() {
    const el = this.vid
    if (!el) return
    el.muted = true
    el.onplay = () => this.setState({ playing: true })
    el.onpause = () => this.setState({ playing: false })
    this.held = matchMedia('(prefers-reduced-motion: reduce)').matches
    this.io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) el.pause()
      else if (!this.held) el.play()?.catch(() => {})
    }, { threshold: 0.25 })
    this.io.observe(el)
  }
  componentWillUnmount() { this.io?.disconnect() }

  renderVals() {
    const s = this.state, sel = T[s.sel];
    const pick = (id: string) => () => this.setState({ sel: id, copied: false });
    const [a, b] = sel.size.split('×').map(Number);
    const area = Math.max(0, parseFloat(s.area) || 0);
    const need = area * (100 + Number(s.waste)) / 100;
    const n = Math.max(0, Math.ceil(need * 10000 / (a * b) - 1e-6));
    const vi = (x: number) => x.toLocaleString('vi-VN', { maximumFractionDigits: 1 });
    const list = TILES.filter((t) => !s.size || t.size === s.size);
    const isRoof = s.mode === 'ngoi';
    const RT = ({ hera: ['Prime Hera', 11, 'tráng men'], planio: ['Prime Planio', 11, 'tráng men'], wave: ['Prime Wave XP', 11, 'tráng men'], kobeco: ['Kobeco', 9, 'xi măng'] } as Record<string, [string, number, string]>)[s.rtype];
    const ra = Math.max(0, parseFloat(s.rarea) || 0);
    const rn = Math.max(0, Math.ceil(ra * RT[1] * (100 + Number(s.rwaste)) / 100 - 1e-6));
    const trim = (v: string) => Math.max(0, Math.ceil(Math.max(0, parseFloat(v) || 0) * 3 * (100 + Number(s.rwaste)) / 100 - 1e-6));
    const rg = trim(s.ridge), eg = trim(s.edge);
    const parts = [rg ? vi(rg) + ' viên ngói nóc' : '', eg ? vi(eg) + ' viên ngói rìa' : ''].filter(Boolean).join(' và ');
    const go = (mode: string) => () => this.setState({ mode, copied: false });
    const msg = isRoof ? 'Mình quan tâm ngói ' + RT[0] + ' (' + RT[2] + '), cần ' + vi(rn) + ' viên cho ' + vi(ra) + ' m² mái' + (parts ? ', thêm ' + parts : '') + '.' : 'Mình quan tâm gạch ' + sel.name + ' khổ ' + sel.size + ' cm, cần ' + vi(n) + ' viên cho ' + vi(area) + ' m².';
    return {
      vidLabel: s.playing ? 'Dừng video' : 'Phát video',
      vidIcon: s.playing ? 'M4 3h3.500v12H4zM10.500 3H14v12h-3.500z' : 'M5 2.500l10 6.500-10 6.500z',
      vidToggle: () => { const el = this.vid; if (!el) return; if (el.paused) { this.held = false; const p = el.play(); if (p) p.catch(() => {}); } else { this.held = true; el.pause(); } },
      sel, area: s.area, waste: s.waste, count: vi(isRoof ? rn : n), isRoof, isTile: !isRoof, toRoof: () => this.setState({ mode: 'ngoi', rtype: ROOFS[s.roof].n.startsWith('Planio') ? 'planio' : 'hera', copied: false }), toTile: go('gach'),
      calcLine: isRoof ? 'Ngói ' + RT[2] + ', ' + RT[1] + ' viên/m²' + (s.rwaste === '0' ? ', chưa cộng dự phòng.' : ', đã cộng ' + s.rwaste + '% dự phòng.') : 'Tương đương ' + vi(n * a * b / 10000) + ' m², đã gồm phần dự phòng.',
      calcSrc: isRoof ? (s.rtype === 'kobeco' ? media['ikigai.jpg'] : media['roof.jpg']) : sel.src, calcAlt: isRoof ? 'Mái nhà lợp ngói ' + RT[2] : sel.label,
      modes: [['gach', 'Gạch'], ['ngoi', 'Ngói']].map(([k, t]) => { const on = s.mode === k; return { t, on, bg: on ? '#FFFFFF' : 'transparent', fg: on ? '#1D4753' : '#FFFFFF', pick: go(k) }; }),
      unit: isRoof ? 'viên ngói chính' : 'viên', hasTrim: isRoof && !!parts, trimLine: 'Thêm ' + parts + '.', ridge: s.ridge, edge: s.edge,
      setRidge: (e: Ev) => this.setState({ ridge: e.target.value, copied: false }),
      setEdge: (e: Ev) => this.setState({ edge: e.target.value, copied: false }),
      rarea: s.rarea, rtype: s.rtype, rwaste: s.rwaste,
      setRarea: (e: Ev) => this.setState({ rarea: e.target.value, copied: false }),
      setRtype: (e: Ev) => this.setState({ rtype: e.target.value, copied: false }),
      setRwaste: (e: Ev) => this.setState({ rwaste: e.target.value, copied: false }),
      setArea: (e: Ev) => this.setState({ area: e.target.value, copied: false }),
      setWaste: (e: Ev) => this.setState({ waste: e.target.value, copied: false }),
      copy: () => { try { navigator.clipboard.writeText(msg).then(() => this.setState({ copied: true }), () => {}); } catch {} },
      copyText: s.copied ? 'Đã chép, dán vào Zalo' : 'Chép nội dung nhắn Zalo',
      wall: WALL.map(([id, k]) => ({ ...T[id], s: k, on: s.sel === id, pick: pick(id) })),
      shown: (s.all ? list : list.slice(0, 8)).map((t) => { const on = s.big === t.id; return { ...t, on, k: on ? 2 : 1, cur: on ? 'zoom-out' : 'zoom-in', act: (on ? 'Thu nhỏ ' : 'Phóng to ') + t.label, open: () => this.setState({ big: on ? '' : t.id, sel: t.id, copied: false }) }; }),
      toggleAll: () => this.setState({ all: !s.all }),
      moreText: s.all ? 'Thu gọn' : 'Xem tất cả ' + list.length + ' mẫu',
      sizes: SIZES.map(([t, v, px]) => { const on = s.size === v; return { t, on, px: px + 'px', bg: on ? '#1D4753' : '#FFFFFF', fg: on ? '#FFFFFF' : '#1D4753', sq: on ? '#C7A97B' : '#A9BCC2', pick: () => this.setState({ size: v, all: false, big: '' }) }; }),
      baths: BATHS,
      roof: ROOFS[s.roof],
      roofs: ROOFS.map((r, i) => ({ ...r, on: s.roof === i, bg: s.roof === i ? '#FFFFFF' : 'transparent', pick: () => this.setState({ roof: i }) }))
    };
  }

  render() {
    const v = this.renderVals()
    return (
      <main className="hh">
<section id="dau-trang" className="sec" style={{ padding: '56px 0 72px' }}>
<div className="w two" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 5fr) minmax(0, 8fr)', gap: '56px', alignItems: 'center' }}>
<div style={{ display: 'flex', flexDirection: 'column', gap: '24px', alignItems: 'flex-start' }}>
<h1 style={{ fontSize: '58px', lineHeight: '1.08', color: '#1D4753' }}>Chọn gạch cho nhà mình, xem đúng mặt gạch thật</h1>
<p style={{ margin: '0', fontSize: '18px', maxWidth: '32em' }}>Hải Hương có 20 năm kinh nghiệm cung cấp gạch ốp lát, ngói và thiết bị vệ sinh tại Sơn La. Bấm vào từng mẫu để xem mã và khổ gạch.</p>
<div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
<a href="#gach" style={{ display: 'inline-flex', alignItems: 'center', minHeight: '52px', padding: '0 24px', background: '#1D4753', color: '#FFFFFF', fontWeight: '600', textDecoration: 'none', borderRadius: '2px' }}>Xem sản phẩm</a>
<a href="#cong-trinh" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: '52px', padding: '0 24px', border: '1.5px solid #1D4753', fontWeight: '600', textDecoration: 'none', borderRadius: '2px' }}>Xem công trình</a>
</div>
</div>
<div>
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, minmax(0, 1fr))', gap: '4px', background: '#C9D1D3', padding: '4px' }}>
{v.wall.map((t, i) => (<button key={i} type="button" onClick={t.pick} aria-pressed={t.on} aria-label={t.label} style={{ gridColumn: `span ${t.s}`, gridRow: `span ${t.s}`, position: 'relative', padding: '0', border: '0', aspectRatio: '1', background: '#DDE3E4', overflow: 'hidden' }}>
<img src={t.src} alt="" style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }} />
{t.on && (<span aria-hidden="true" style={{ position: 'absolute', inset: '0', border: '5px solid #C7A97B' }}></span>)}
</button>
))}
</div>
<div className="pick" aria-live="polite" style={{ display: 'grid', gridTemplateColumns: '104px minmax(0, 1fr) auto', gap: '20px', alignItems: 'center', paddingTop: '20px' }}>
<img src={v.sel.src} alt="" style={{ width: '104px', height: '72px', objectFit: 'cover' }} />
<div><div style={{ fontWeight: '700', fontSize: '20px', lineHeight: '1.3' }}>{v.sel.name}</div><div style={{ color: '#4C6067' }}>Khổ {v.sel.size} cm, {v.sel.look}</div></div>
<a className="cta" href="#gach" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: '48px', padding: '0 20px', background: '#C7A97B', color: '#16292F', fontWeight: '600', textDecoration: 'none', borderRadius: '2px' }}>Xem thêm mẫu gạch</a>
</div>
</div>
</div>
</section>

<section id="doi-tac" className="sec" style={{ padding: '24px 0 80px' }}>
<div className="w">
<h2 style={{ fontSize: '32px', lineHeight: '1.15', color: '#1D4753', marginBottom: '28px' }}>Đối tác của các thương hiệu lớn</h2>
<div className="two" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 10fr)', gap: '24px', alignItems: 'center', borderTop: '1px solid #C9D1D3', padding: '28px 0' }}><h3 style={{ fontSize: '18px', lineHeight: '1.3' }}>Gạch ốp lát</h3><ul className="br" style={{ listStyle: 'none', margin: '0', padding: '0', display: 'grid', gridTemplateColumns: '1fr 1.2fr 1.7fr 1.1fr 1fr', gap: '12px 24px' }}><li style={{ fontFamily: 'var(--font-head)', fontWeight: '700', fontSize: '28px', lineHeight: '1.2', color: '#1D4753', whiteSpace: 'nowrap' }}>Prime</li><li style={{ fontFamily: 'var(--font-head)', fontWeight: '700', fontSize: '28px', lineHeight: '1.2', color: '#1D4753', whiteSpace: 'nowrap' }}>Đồng Tâm</li><li style={{ fontFamily: 'var(--font-head)', fontWeight: '700', fontSize: '28px', lineHeight: '1.2', color: '#1D4753', whiteSpace: 'nowrap' }}>Vitto</li><li style={{ fontFamily: 'var(--font-head)', fontWeight: '700', fontSize: '28px', lineHeight: '1.2', color: '#1D4753', whiteSpace: 'nowrap' }}>Hoàn Mỹ</li><li style={{ fontFamily: 'var(--font-head)', fontWeight: '700', fontSize: '28px', lineHeight: '1.2', color: '#1D4753', whiteSpace: 'nowrap' }}>TTC</li></ul></div>
<div className="two" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 10fr)', gap: '24px', alignItems: 'center', borderTop: '1px solid #C9D1D3', padding: '28px 0' }}><h3 style={{ fontSize: '18px', lineHeight: '1.3' }}>Thiết bị vệ sinh</h3><ul className="br" style={{ listStyle: 'none', margin: '0', padding: '0', display: 'grid', gridTemplateColumns: '1fr 1.2fr 1.7fr 1.1fr 1fr', gap: '12px 24px' }}><li style={{ fontFamily: 'var(--font-head)', fontWeight: '700', fontSize: '28px', lineHeight: '1.2', color: '#1D4753', whiteSpace: 'nowrap' }}>Inax</li><li style={{ fontFamily: 'var(--font-head)', fontWeight: '700', fontSize: '28px', lineHeight: '1.2', color: '#1D4753', whiteSpace: 'nowrap' }}>Toto</li><li style={{ fontFamily: 'var(--font-head)', fontWeight: '700', fontSize: '28px', lineHeight: '1.2', color: '#1D4753', whiteSpace: 'nowrap' }}>American Standard</li><li style={{ fontFamily: 'var(--font-head)', fontWeight: '700', fontSize: '28px', lineHeight: '1.2', color: '#1D4753', whiteSpace: 'nowrap' }}>Cotto</li><li style={{ fontFamily: 'var(--font-head)', fontWeight: '700', fontSize: '28px', lineHeight: '1.2', color: '#1D4753', whiteSpace: 'nowrap' }}>Viglacera</li></ul></div>
</div>
</section>
<section id="gach" className="sec" style={{ padding: '72px 0', background: '#EEF2F3' }}>
<div className="w">
<div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: '24px 48px', marginBottom: '32px' }}>
<div style={{ maxWidth: '560px' }}><h2 style={{ fontSize: '42px', lineHeight: '1.12', color: '#1D4753' }}>Chọn theo khổ gạch</h2>
<p style={{ margin: '12px 0 0' }}>Bấm vào ảnh để phóng to. Phòng khách thường dùng 60×60 hoặc 80×80, sân và nhà tắm hợp với 30×30, 50×50.</p></div>
<div className="sz" role="group" aria-label="Lọc theo khổ gạch" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'end', gap: '8px' }}>
{v.sizes.map((z, i) => (<button key={i} type="button" onClick={z.pick} aria-pressed={z.on} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', gap: '8px', minWidth: '76px', minHeight: '48px', padding: '10px 12px', background: z.bg, color: z.fg, border: '1.5px solid #1D4753', borderRadius: '2px', fontWeight: '600' }}><span aria-hidden="true" style={{ display: 'block', width: z.px, height: z.px, background: z.sq }}></span>{z.t}</button>
))}
</div>
</div>
<div className="g4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gridAutoFlow: 'dense', gap: '28px 16px' }}>
{v.shown.map((t, i) => (<div key={i} style={{ gridColumn: `span ${t.k}`, gridRow: `span ${t.k}`, display: 'flex', flexDirection: 'column' }}>
<button type="button" onClick={t.open} aria-expanded={t.on} aria-label={t.act} style={{ display: 'block', width: '100%', padding: '0', border: '0', background: '#DDE3E4', cursor: t.cur }}><img src={t.src} alt={t.label} style={{ display: 'block', width: '100%', aspectRatio: '1', objectFit: 'cover' }} loading="lazy" /></button>
<div style={{ fontWeight: '700', fontSize: '17px', marginTop: '12px' }}>{t.name}</div>
<div style={{ color: '#4C6067', fontSize: '15px' }}>{t.size} cm, {t.look}</div>
{t.on && (<a href="#tinh-gach" onClick={v.toTile} style={{ display: 'inline-flex', alignItems: 'center', minHeight: '44px', fontWeight: '600', textUnderlineOffset: '4px' }}>Tính số viên cho mẫu này</a>)}
</div>
))}
</div>
<div style={{ marginTop: '28px' }}><button type="button" onClick={v.toggleAll} style={{ minHeight: '52px', padding: '0 24px', background: 'transparent', color: '#1D4753', border: '1.5px solid #1D4753', borderRadius: '2px', fontWeight: '600' }}>{v.moreText}</button> <a href="/san-pham" style={{ display: 'inline-flex', alignItems: 'center', minHeight: '52px', padding: '0 16px', fontWeight: 600, textUnderlineOffset: '4px' }}>Xem toàn bộ sản phẩm</a></div>
</div>
</section>


<section id="cong-trinh" className="sec" style={{ padding: '80px 0' }}>
<div className="w">
<h2 style={{ fontSize: '42px', lineHeight: '1.12', color: '#1D4753' }}>Công trình Hải Hương đã cung cấp vật liệu</h2>
<p style={{ margin: '12px 0 32px', maxWidth: '40em' }}>Trường học, khu nghỉ dưỡng và spa tại Sơn La.</p>
<div className="g3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '24px' }}>
<div><img src={media['phoenix.jpg']} alt="Phoenix Spa &amp; Wellness, hồ bơi ốp lát ô vuông xanh rêu và đen trước tòa nhà trắng mái gỗ" style={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', objectPosition: '50% 75%' }} loading="lazy" /><div style={{ fontWeight: '700', fontSize: '18px', marginTop: '14px' }}>Phoenix Spa &amp; Wellness</div><div style={{ color: '#4C6067' }}>Hải Hương cung cấp gạch, thiết bị vệ sinh và điện nước</div></div>
<div><img src={media['vigolando.jpg']} alt="Phòng nghỉ Vigolando Resort với giường lớn, sàn sáng bóng và cửa kính nhìn ra đồi" style={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }} loading="lazy" /><div style={{ fontWeight: '700', fontSize: '18px', marginTop: '14px' }}>Vigolando Resort, Vân Hồ</div><div style={{ color: '#4C6067' }}>Hải Hương cung cấp toàn bộ gạch</div></div>
<div><img src={media['ikigai.jpg']} alt="Ikigai Retreat, các căn nhà tường trắng lợp ngói màu ghi đen quanh sân lát đá" style={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }} loading="lazy" /><div style={{ fontWeight: '700', fontSize: '18px', marginTop: '14px' }}>Ikigai Retreat</div><div style={{ color: '#4C6067' }}>Hải Hương cung cấp ngói Kobeco và thiết bị điện nước</div></div>
</div>
<p style={{ margin: '32px 0 0', maxWidth: '44em' }}>Hải Hương cũng cung cấp toàn bộ gạch cho <strong>Trường liên cấp Yên Sơn</strong> và <strong>Trường liên cấp Chiềng Sơn</strong>.</p>
</div>
</section>
<section id="ve-sinh" className="sec" style={{ padding: '80px 0', borderTop: '1px solid #DDE3E4' }}>
<div className="w">
<div className="two" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 7fr) minmax(0, 5fr)', gap: '56px', alignItems: 'center' }}>
<img src={media['bath.jpg']} alt="Phòng tắm lắp bồn cầu, sen cây, tủ chậu và gương" style={{ display: 'block', width: '100%', aspectRatio: '11 / 8', objectFit: 'cover' }} loading="lazy" />
<div>
<h2 style={{ fontSize: '42px', lineHeight: '1.12', color: '#1D4753' }}>Thiết bị vệ sinh cho trọn phòng tắm</h2>
<p style={{ margin: '16px 0 24px', maxWidth: '34em' }}>Bồn cầu, lavabo, sen và vòi từ Inax, Toto, American Standard, Cotto, Viglacera, cùng hàng nhập khẩu Roy và Mogen.</p>
<a href="https://zalo.me/0399925882" style={{ display: 'inline-flex', alignItems: 'center', minHeight: '52px', padding: '0 24px', background: '#1D4753', color: '#FFFFFF', fontWeight: '600', textDecoration: 'none', borderRadius: '2px' }} target="_blank" rel="noopener">Nhắn Zalo để được tư vấn</a>
</div>
</div>
<div className="g4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '1px', background: '#C9D1D3', border: '1px solid #C9D1D3', marginTop: '48px' }}>
{v.baths.map((b, i) => (<div key={i} style={{ background: '#FFFFFF', padding: '20px', display: 'flex', flexDirection: 'column' }}>
<img src={b.src} alt={`${b.t} ${b.c}`} style={{ display: 'block', width: '100%', aspectRatio: '1', objectFit: 'cover' }} loading="lazy" />
<div style={{ marginTop: '16px', color: '#4C6067', fontSize: '15px' }}>{b.t}</div>
<div style={{ fontWeight: '700', fontSize: '16px', whiteSpace: 'nowrap' }}>{b.c}</div>
</div>
))}
</div>
</div>
</section>

<section id="ngoi" className="sec" style={{ padding: '72px 0', background: '#EEF2F3' }}>
<div className="w two" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 5fr) minmax(0, 4fr) minmax(0, 3fr)', gap: '40px', alignItems: 'center' }}>
<img src={media['roof.jpg']} alt="Mái nhà lợp ngói sóng màu đỏ" style={{ display: 'block', width: '100%', aspectRatio: '1', objectFit: 'cover' }} loading="lazy" />
<div>
<h2 style={{ fontSize: '42px', lineHeight: '1.12', color: '#1D4753' }}>Ngói Prime cho mái nhà vùng cao</h2>
<p style={{ margin: '16px 0 24px' }}>Ngói tráng men Hera, Planio và Wave XP với 17 màu. Bấm vào màu để xem viên ngói. Chúng tôi có thêm ngói xi măng Kobeco.</p>
<div role="group" aria-label="Chọn màu ngói" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
{v.roofs.map((r, i) => (<button key={i} type="button" onClick={r.pick} aria-pressed={r.on} style={{ display: 'flex', alignItems: 'center', gap: '14px', minHeight: '52px', padding: '6px 12px', background: r.bg, border: '0', borderRadius: '2px', textAlign: 'left', color: '#16292F', fontWeight: '600' }}><span aria-hidden="true" style={{ width: '32px', height: '32px', background: r.hex }}></span>{r.n}</button>
))}
</div>
<a href="#tinh-gach" onClick={v.toRoof} style={{ display: 'inline-flex', alignItems: 'center', minHeight: '48px', marginTop: '16px', padding: '0 20px', border: '1.5px solid #1D4753', fontWeight: '600', textDecoration: 'none', borderRadius: '2px' }}>Tính số viên ngói</a>
</div>
<div style={{ background: '#FFFFFF', padding: '16px', justifySelf: 'stretch' }}><img src={v.roof.src} alt={v.roof.n} style={{ display: 'block', width: '100%', maxHeight: '420px', aspectRatio: '32 / 38', objectFit: 'contain' }} loading="lazy" />
<div style={{ fontWeight: '700', textAlign: 'center' }}>{v.roof.n}</div></div>
</div>
</section>




<section id="tinh-gach" className="sec" style={{ padding: '72px 0', background: '#1D4753', color: '#FFFFFF' }}>
<div className="w two" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '72px', alignItems: 'center' }}>
<div>
<h2 style={{ fontSize: '42px', lineHeight: '1.12' }}>Nhà bạn cần bao nhiêu viên?</h2>
<div role="group" aria-label="Chọn loại cần tính" style={{ display: 'flex', gap: '8px', marginTop: '20px' }}>
{v.modes.map((m, i) => (<button key={i} type="button" onClick={m.pick} aria-pressed={m.on} style={{ minHeight: '48px', minWidth: '112px', padding: '0 20px', background: m.bg, color: m.fg, border: '1.5px solid #FFFFFF', borderRadius: '2px', fontWeight: '600' }}>{m.t}</button>))}
</div>
{v.isTile && (<div>
<p style={{ margin: '12px 0 28px', color: '#D6E2E5' }}>Đang tính cho mẫu {v.sel.name}, khổ {v.sel.size} cm.</p>
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
<div><label htmlFor="dt" style={{ display: 'block', fontWeight: '600', marginBottom: '8px' }}>Diện tích cần lát (m²)</label>
<input id="dt" type="number" min={1} inputMode="decimal" value={v.area} onChange={v.setArea} style={{ boxSizing: 'border-box', width: '100%', height: '56px', padding: '0 16px', font: 'inherit', fontSize: '20px', fontWeight: '600', color: '#16292F', background: '#FFFFFF', border: '0', borderRadius: '2px' }} /></div>
<div><label htmlFor="hh" style={{ display: 'block', fontWeight: '600', marginBottom: '8px' }}>Cắt, vỡ dự phòng</label>
<select id="hh" value={v.waste} onChange={v.setWaste} style={{ boxSizing: 'border-box', width: '100%', height: '56px', padding: '0 16px', font: 'inherit', color: '#16292F', background: '#FFFFFF', border: '0', borderRadius: '2px' }}><option value="5">5%, lát thẳng</option><option value="10">10%, lát chéo hoặc phòng nhiều góc</option></select></div>
</div>
</div>)}
{v.isRoof && (<div>
<p style={{ margin: '12px 0 28px', color: '#D6E2E5' }}>Đo theo mặt mái dốc, không phải diện tích nền nhà.</p>
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '20px' }}>
<div><label htmlFor="dtm" style={{ display: 'block', fontWeight: '600', marginBottom: '8px' }}>Diện tích mái (m²)</label>
<input id="dtm" type="number" min={1} inputMode="decimal" value={v.rarea} onChange={v.setRarea} style={{ boxSizing: 'border-box', width: '100%', height: '56px', padding: '0 16px', font: 'inherit', color: '#16292F', background: '#FFFFFF', border: '0', borderRadius: '2px', fontSize: '20px', fontWeight: '600' }} /></div>
<div><label htmlFor="ln" style={{ display: 'block', fontWeight: '600', marginBottom: '8px' }}>Loại ngói</label>
<select id="ln" value={v.rtype} onChange={v.setRtype} style={{ boxSizing: 'border-box', width: '100%', height: '56px', padding: '0 16px', font: 'inherit', color: '#16292F', background: '#FFFFFF', border: '0', borderRadius: '2px' }}><option value="hera">Prime Hera</option><option value="planio">Prime Planio</option><option value="wave">Prime Wave XP</option><option value="kobeco">Kobeco</option></select></div>
<div><label htmlFor="hhm" style={{ display: 'block', fontWeight: '600', marginBottom: '8px' }}>Cắt, vỡ dự phòng</label>
<select id="hhm" value={v.rwaste} onChange={v.setRwaste} style={{ boxSizing: 'border-box', width: '100%', height: '56px', padding: '0 16px', font: 'inherit', color: '#16292F', background: '#FFFFFF', border: '0', borderRadius: '2px' }}><option value="0">Không cộng thêm</option><option value="3">3%</option><option value="5">5%</option></select></div>
<div><label htmlFor="dnoc" style={{ display: 'block', fontWeight: '600', marginBottom: '8px' }}>Chiều dài nóc (m)</label>
<input id="dnoc" type="number" min={0} inputMode="decimal" placeholder="0" value={v.ridge} onChange={v.setRidge} style={{ boxSizing: 'border-box', width: '100%', height: '56px', padding: '0 16px', font: 'inherit', color: '#16292F', background: '#FFFFFF', border: '0', borderRadius: '2px', fontSize: '20px', fontWeight: '600' }} /></div>
<div><label htmlFor="dria" style={{ display: 'block', fontWeight: '600', marginBottom: '8px' }}>Chiều dài rìa (m)</label>
<input id="dria" type="number" min={0} inputMode="decimal" placeholder="0" value={v.edge} onChange={v.setEdge} style={{ boxSizing: 'border-box', width: '100%', height: '56px', padding: '0 16px', font: 'inherit', color: '#16292F', background: '#FFFFFF', border: '0', borderRadius: '2px', fontSize: '20px', fontWeight: '600' }} /></div>
</div>
</div>)}
</div>
<div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 3fr)', background: '#FFFFFF', color: '#16292F' }}>
<img src={v.calcSrc} alt={v.calcAlt} style={{ display: 'block', width: '100%', height: '100%', minHeight: '280px', objectFit: 'cover' }} loading="lazy" />
<div aria-live="polite" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '12px', justifyContent: 'center' }}>
<div><span style={{ fontFamily: 'var(--font-head)', fontWeight: '700', fontSize: '60px', lineHeight: '1', color: '#1D4753' }}>{v.count}</span> <span style={{ fontWeight: '600', fontSize: '20px' }}>{v.unit}</span></div>
<div>{v.calcLine}</div>
{v.hasTrim && (<div style={{ fontWeight: '600' }}>{v.trimLine}</div>)}
<button type="button" onClick={v.copy} style={{ minHeight: '48px', padding: '8px 16px', background: '#FFFFFF', color: '#1D4753', border: '1.5px solid #1D4753', borderRadius: '2px', fontWeight: '600' }}>{v.copyText}</button>
<a href="https://zalo.me/0399925882" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', minHeight: '48px', padding: '4px 16px', background: '#C7A97B', color: '#16292F', fontWeight: '600', textDecoration: 'none', borderRadius: '2px' }} target="_blank" rel="noopener">Mở Zalo</a>
</div>
</div>
</div>
</section>
<section id="dai-ly" className="sec" style={{ padding: '56px 0', background: '#FFFFFF' }}>
<div className="w two" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 5fr) minmax(0, 5fr) minmax(0, 4fr)', gap: '40px', alignItems: 'center' }}>
<div style={{ position: 'relative' }}>
<video ref={this.setVid} src={media['video.mp4']} poster={media['video-poster.jpg']} muted={true} loop={true} playsInline={true} preload="none" aria-label="Kho gạch, tường gạch mẫu tại showroom và công trình Phoenix Spa" style={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', background: '#DDE3E4' }}></video>
<button type="button" onClick={v.vidToggle} aria-label={v.vidLabel} style={{ position: 'absolute', right: '12px', bottom: '12px', width: '44px', height: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0', background: '#1D4753', color: '#FFFFFF', border: '0', borderRadius: '2px' }}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="currentColor"><path d={v.vidIcon}></path></svg></button>
</div>
<div>
<h2 style={{ fontSize: '36px', lineHeight: '1.12', color: '#1D4753' }}>Mua gần nhà, tại hơn 30 đại lý ở Sơn La</h2>
<p style={{ margin: '16px 0 28px', maxWidth: '34em' }}>Bạn có cửa hàng vật liệu xây dựng? Nhập hàng từ tổng kho Hải Hương, có catalog và hỗ trợ trưng bày.</p>
<a href="tel:0399925882" style={{ display: 'inline-flex', alignItems: 'center', minHeight: '52px', padding: '0 24px', background: '#1D4753', color: '#FFFFFF', fontWeight: '600', textDecoration: 'none', borderRadius: '2px' }}>Gọi đăng ký làm đại lý</a>
</div>
<dl style={{ margin: '0', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)' }}>
<div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', padding: '14px 0', borderBottom: '1px solid #C9D1D3' }}><dt style={{ fontWeight: '700' }}>Sông Mã</dt><dd style={{ margin: '0', textAlign: 'right' }}>VLXD Đồng Nhàn</dd></div>
<div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', padding: '14px 0', borderBottom: '1px solid #C9D1D3' }}><dt style={{ fontWeight: '700' }}>Bắc Yên</dt><dd style={{ margin: '0', textAlign: 'right' }}>VLXD Đính Huệ</dd></div>
<div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', padding: '14px 0', borderBottom: '1px solid #C9D1D3' }}><dt style={{ fontWeight: '700' }}>Yên Châu</dt><dd style={{ margin: '0', textAlign: 'right' }}>VLXD Hanh Minh</dd></div>
<div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', padding: '14px 0', borderBottom: '1px solid #C9D1D3' }}><dt style={{ fontWeight: '700' }}>Ngã ba Tà Làng</dt><dd style={{ margin: '0', textAlign: 'right' }}>VLXD Nhật Tuyền</dd></div>
</dl>
</div>
</section>
<section id="dia-chi" className="sec" style={{ padding: '72px 0', background: '#EEF2F3' }}>
<div className="w">
<h2 style={{ fontSize: '42px', lineHeight: '1.12', color: '#1D4753' }}>Đến xem gạch tận nơi</h2>
<div className="g3" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '24px', marginTop: '32px' }}>
<div style={{ background: '#FFFFFF', display: 'flex', flexDirection: 'column' }}>
<img src={media['showroom2.jpg']} alt="Mặt tiền showroom Hải Hương với biển đỏ, gạch và ngói mẫu bày trước cửa" style={{ display: 'block', width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', objectPosition: '50% 89%' }} loading="lazy" />
<div style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-start' }}><h3 style={{ fontSize: '26px', lineHeight: '1.2', color: '#1D4753' }}>Showroom</h3>
<div style={{ fontSize: '18px' }}>499, tổ dân phố Nhà Nghỉ, phường Thảo Nguyên, Sơn La</div><div style={{ color: '#4C6067' }}>Mở cửa tất cả các ngày, 7:30 – 18:00</div>
<a href="https://www.google.com/maps/dir/?api=1&amp;destination=20.8425901,104.6700269&amp;destination_place_id=ChIJ311G-1GVMzERTY1KMNmrmks" style={{ marginTop: '12px', gap: '10px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: '52px', padding: '0 24px', background: '#1D4753', color: '#FFFFFF', fontWeight: '600', textDecoration: 'none', borderRadius: '2px' }} target="_blank" rel="noopener"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z"></path><circle cx="12" cy="9.500" r="2.500"></circle></svg>Chỉ đường trên Google Maps</a></div></div>
<div style={{ background: '#FFFFFF', display: 'flex', flexDirection: 'column' }}>
<img src={media['kho.jpg']} alt="Tổng kho gạch và thiết bị vệ sinh Hải Hương, các kiện gạch xếp hai bên cửa kho" style={{ display: 'block', width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', objectPosition: '50% 85%' }} loading="lazy" />
<div style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-start' }}><h3 style={{ fontSize: '26px', lineHeight: '1.2', color: '#1D4753' }}>Tổng kho</h3>
<div style={{ fontSize: '18px' }}>Tổ dân phố Bó Bun, phường Vân Sơn, Sơn La</div><div style={{ color: '#4C6067' }}>Mở cửa tất cả các ngày, 7:30 – 18:00</div>
<a href="https://www.google.com/maps/dir/?api=1&amp;destination=20.8355955,104.6665412&amp;destination_place_id=ChIJhdrUdl3rMzERGF2sLev765E" style={{ marginTop: '12px', gap: '10px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: '52px', padding: '0 24px', background: '#1D4753', color: '#FFFFFF', fontWeight: '600', textDecoration: 'none', borderRadius: '2px' }} target="_blank" rel="noopener"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z"></path><circle cx="12" cy="9.500" r="2.500"></circle></svg>Chỉ đường trên Google Maps</a></div></div>
</div>
</div>
</section>

        <ContactForm />
      </main>
    )
  }
}
