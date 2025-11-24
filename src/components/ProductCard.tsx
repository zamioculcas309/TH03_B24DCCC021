import React from 'react'
import { Product } from '../types'
import { Link } from 'react-router-dom'

export default function ProductCard({ product }: { product: Product }){
  return (
    <div className="card">
      <img
  src={product.image || 'https://via.placeholder.com/150'}
  alt={product.ten}
  style={{
    width: '100%',
    height: '200px',
    objectFit: 'contain',
    background: '#fff',
    borderRadius: '6px'
  }}
/>

      <h3>{product.ten}</h3>
      <p>{product.danhMuc} • {product.gia.toLocaleString()} VND</p>
      <p>Qty: {product.soLuong}</p>
      <div className="card-actions">
        <Link to={`/products/${product.id}`}>View</Link>
        <Link to={`/edit/${product.id}`}>Edit</Link>
      </div>
    </div>
  )
}
