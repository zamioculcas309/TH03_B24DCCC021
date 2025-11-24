import React from 'react'
import { Category } from '../types'

const categories: (Category|'All')[] = ['All','Điện tử','Quần áo','Đồ ăn','Sách','Khác']

export default function FilterPanel({ category, setCategory, min, setMin, max, setMax }:
  { category: string, setCategory: (s:string)=>void, min: number|'', setMin:(v:number|'')=>void, max:number|'', setMax:(v:number|'')=>void }){
  return (
    <div className="filter">
      <select value={category} onChange={e=>setCategory(e.target.value)}>
        {categories.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <input type="number" placeholder="Min giá" value={min as any} onChange={e=> setMin(e.target.value ? Number(e.target.value) : '')}/>
      <input type="number" placeholder="Max giá" value={max as any} onChange={e=> setMax(e.target.value ? Number(e.target.value) : '')}/>
    </div>
  )
}
