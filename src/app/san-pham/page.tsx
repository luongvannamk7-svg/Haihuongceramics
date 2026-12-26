'use client'
import { useState, useMemo, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import ProductCard from '@/components/ProductCard'
import { mockProducts, mockCategories } from '@/lib/mockData'

const sortOptions = [
  { value: 'default', label: 'Mặc định' },
  { value: 'name-asc', label: 'Tên A–Z' },
]

function ProductsContent() {
  const searchParams = useSearchParams()
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('')
  const [sort, setSort] = useState('default')
  const [showFilter, setShowFilter] = useState(false)

  useEffect(() => {
    const cat = searchParams.get('danh-muc')
    if (cat) setActiveCategory(cat)
  }, [searchParams])

  const filtered = useMemo(() => {
    let items = [...mockProducts]
    if (activeCategory) items = items.filter(p => p.category.slug.current === activeCategory)
    if (search) items = items.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    if (sort === 'name-asc') items.sort((a, b) => a.name.localeCompare(b.name, 'vi'))
    return items
  }, [search, activeCategory, sort])

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Sidebar filter (desktop) */}
      <aside className="hidden lg:block w-56 shrink-0">
        <div className="bg-white border border-[#C9D1D3] p-5 rounded-sm sticky top-28">
          <h3 className="font-semibold text-sm uppercase tracking-widest text-[#16292F] mb-4">Danh Mục</h3>
          <ul className="space-y-2">
            <li>
              <button
                onClick={() => setActiveCategory('')}
                className={`text-sm w-full text-left py-1.5 px-2 rounded-sm transition-colors ${activeCategory === '' ? 'bg-[#1D4753] text-white font-medium' : 'text-[#4C6067] hover:text-[#1D4753]'}`}
              >
                Tất cả sản phẩm
              </button>
            </li>
            {mockCategories.map(cat => (
              <li key={cat._id}>
                <button
                  onClick={() => setActiveCategory(cat.slug.current)}
                  className={`text-sm w-full text-left py-1.5 px-2 rounded-sm transition-colors ${activeCategory === cat.slug.current ? 'bg-[#1D4753] text-white font-medium' : 'text-[#4C6067] hover:text-[#1D4753]'}`}
                >
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4C6067]" />
            <input
              type="text"
              placeholder="Tìm kiếm sản phẩm..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-[#C9D1D3] rounded-sm text-sm focus:outline-none focus:border-[#1D4753] bg-white"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4C6067]">
                <X size={14} />
              </button>
            )}
          </div>
          <div className="flex gap-2">
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="border border-[#C9D1D3] rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-[#1D4753] bg-white text-[#16292F]"
            >
              {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <button
              onClick={() => setShowFilter(!showFilter)}
              className="lg:hidden flex items-center gap-2 border border-[#C9D1D3] rounded-sm px-3 py-2.5 text-sm bg-white"
            >
              <SlidersHorizontal size={16} /> Lọc
            </button>
          </div>
        </div>

        {/* Mobile filter */}
        {showFilter && (
          <div className="lg:hidden bg-white border border-[#C9D1D3] rounded-sm p-4 mb-4 flex flex-wrap gap-2">
            <button
              onClick={() => { setActiveCategory(''); setShowFilter(false) }}
              className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${activeCategory === '' ? 'bg-[#1D4753] text-white border-[#1D4753]' : 'border-[#C9D1D3] text-[#4C6067]'}`}
            >
              Tất cả
            </button>
            {mockCategories.map(cat => (
              <button
                key={cat._id}
                onClick={() => { setActiveCategory(cat.slug.current); setShowFilter(false) }}
                className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${activeCategory === cat.slug.current ? 'bg-[#1D4753] text-white border-[#1D4753]' : 'border-[#C9D1D3] text-[#4C6067]'}`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-[#4C6067]">Tìm thấy <strong className="text-[#16292F]">{filtered.length}</strong> sản phẩm</p>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-5">
            {filtered.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-sm border border-[#C9D1D3]">
            <p className="text-[#4C6067] text-lg mb-2">Không tìm thấy sản phẩm</p>
            <button onClick={() => { setSearch(''); setActiveCategory('') }} className="text-sm text-[#1D4753] underline">Xóa bộ lọc</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default function ProductsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-[#4C6067] mb-6">
        <a href="/" className="hover:text-[#1D4753]">Trang chủ</a>
        <span className="mx-2">/</span>
        <span className="text-[#16292F]">Sản phẩm</span>
      </nav>
      <Suspense fallback={<div className="text-center py-20 text-[#4C6067]">Đang tải...</div>}>
        <ProductsContent />
      </Suspense>
    </div>
  )
}
