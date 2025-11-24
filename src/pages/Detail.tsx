import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useProductContext } from '../context/ProductContext'

export default function Detail(){
  const { id } = useParams()
  const nav = useNavigate()
  const { state, dispatch } = useProductContext()
  const product = state.products.find(p => p.id === Number(id))
  if (!product) return <div>Product not found</div>

  return (
    <div className="detail">
      <h2>{product.ten}</h2>
      <p><strong>Danh mục:</strong> {product.danhMuc}</p>
      <p><strong>Giá:</strong> {product.gia.toLocaleString()}</p>
      <p><strong>Số lượng:</strong> {product.soLuong}</p>
      <p><strong>Mô tả:</strong> {product.moTa}</p>
      <div className="actions">
        <button onClick={() => nav(`/edit/${product.id}`)}>Edit</button>
        <button onClick={() => {
          if (confirm('Xác nhận xóa sản phẩm này?')) {
            dispatch({type:'delete', payload: product.id})
            nav('/')
          }
        }}>Delete</button>
      </div>
    </div>
  )
}
