import React from 'react'
import { useParams } from 'react-router-dom'
import ProductForm from '../components/ProductForm'

export default function Edit(){
  const { id } = useParams()
  return (
    <div>
      <h2>Chỉnh sửa sản phẩm</h2>
      <ProductForm editId={id ? Number(id) : undefined} />
    </div>
  )
}
