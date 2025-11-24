import React from 'react'

export default function Pagination({ page, setPage, totalPages, totalItems }:
  { page:number, setPage:(n:number)=>void, totalPages:number, totalItems:number }){
  return (
    <div className="pagination">
      <button onClick={()=> setPage(Math.max(1, page-1))} disabled={page===1}>Previous</button>
      <span> Page {page} / {totalPages} </span>
      <button onClick={()=> setPage(Math.min(totalPages, page+1))} disabled={page===totalPages}>Next</button>
      <span> • Tổng: {totalItems} sản phẩm</span>
    </div>
  )
}
