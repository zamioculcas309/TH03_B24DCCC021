import React, { useMemo, useState } from 'react'
import { useProductContext } from '../context/ProductContext'
import ProductCard from '../components/ProductCard'
import SearchBar from '../components/SearchBar'
import FilterPanel from '../components/FilterPanel'
import Pagination from '../components/Pagination'

const ITEMS_PER_PAGE = 6

export default function Home(){
  const { state } = useProductContext()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<string>('All')
  const [min, setMin] = useState<number | ''>('')
  const [max, setMax] = useState<number | ''>('')
  const [page, setPage] = useState(1)

  const filtered = useMemo(()=>{
    return state.products.filter(p=>{
      if (category !== 'All' && p.danhMuc !== category) return false
      if (search && !p.ten.toLowerCase().includes(search.toLowerCase())) return false
      if (min !== '' && p.gia < Number(min)) return false
      if (max !== '' && p.gia > Number(max)) return false
      return true
    })
  },[state.products, search, category, min, max])

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / ITEMS_PER_PAGE))
  const current = filtered.slice((page-1)*ITEMS_PER_PAGE, page*ITEMS_PER_PAGE)

  return (
    <div>
      <div className="controls">
        <SearchBar value={search} onChange={setSearch}/>
        <FilterPanel category={category} setCategory={setCategory} min={min} setMin={setMin} max={max} setMax={setMax}/>
      </div>

      <div className="list">
        {current.map(p => <ProductCard key={p.id} product={p} />)}
      </div>

      <Pagination page={page} setPage={setPage} totalPages={totalPages} totalItems={total}/>
    </div>
  )
}
