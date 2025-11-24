import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProductContext } from '../context/ProductContext'
import { Product, Category } from '../types'

export default function ProductForm({ editId }: { editId?: number }){
  const { state, dispatch } = useProductContext()
  const navigate = useNavigate()
  const editing = editId ? state.products.find(p=>p.id===editId) : undefined

  const [ten, setTen] = useState(editing?.ten ?? '')
  const [danhMuc, setDanhMuc] = useState<Category>(editing?.danhMuc ?? 'Điện tử')
  const [gia, setGia] = useState<number | ''>(editing?.gia ?? '')
  const [soLuong, setSoLuong] = useState<number | ''>(editing?.soLuong ?? '')
  const [image, setImage] = useState(editing?.image ?? '')
  const [moTa, setMoTa] = useState(editing?.moTa ?? '')
  const [errors, setErrors] = useState<Record<string,string>>({})

  useEffect(()=> {
    if (editing) {
      setTen(editing.ten)
      setDanhMuc(editing.danhMuc)
      setGia(editing.gia)
      setSoLuong(editing.soLuong)
      setMoTa(editing.moTa)
    }
  },[editing])

  function validate() {
    const e: Record<string,string> = {}
    if (!ten || ten.trim().length < 3) e.ten = 'Tên phải ít nhất 3 ký tự'
    if (gia === '' || isNaN(Number(gia)) || Number(gia) <= 0) e.gia = 'Giá phải là số dương'
    if (soLuong === '' || !Number.isInteger(Number(soLuong)) || Number(soLuong) < 0) e.soLuong = 'Số lượng phải là số nguyên không âm'
    if (!danhMuc) e.danhMuc = 'Chọn danh mục'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function onSubmit(e:React.FormEvent){
    e.preventDefault()
    if (!validate()) return
    if (editing){
      const updated: Product = { id: editing.id, ten, danhMuc, gia: Number(gia), soLuong: Number(soLuong), moTa }
      dispatch({type:'update', payload: updated})
      navigate(`/products/${editing.id}`)
    } else {
      const nextId = Math.max(0, ...state.products.map(p=>p.id)) + 1
      const added: Product = { id: nextId, ten, danhMuc, gia: Number(gia), soLuong: Number(soLuong), moTa }
      dispatch({type:'add', payload: added})
      navigate('/')
    }
  }

  return (
    <form onSubmit={onSubmit} className="form">
      <label> Tên
        <input value={ten} onChange={e=>setTen(e.target.value)} />
        {errors.ten && <div className="error">{errors.ten}</div>}
      </label>

      <label> Danh mục
        <select value={danhMuc} onChange={e=> setDanhMuc(e.target.value as Category)}>
          <option>Điện tử</option>
          <option>Quần áo</option>
          <option>Đồ ăn</option>
          <option>Sách</option>
          <option>Khác</option>
        </select>
        {errors.danhMuc && <div className="error">{errors.danhMuc}</div>}
      </label>

      <label> Giá
        <input type="number" value={gia as any} onChange={e=> setGia(e.target.value ? Number(e.target.value) : '')} />
        {errors.gia && <div className="error">{errors.gia}</div>}
      </label>

      <label> Số lượng
        <input type="number" value={soLuong as any} onChange={e=> setSoLuong(e.target.value ? Number(e.target.value) : '')} />
        {errors.soLuong && <div className="error">{errors.soLuong}</div>}
      </label>

      <label> Mô tả
        <textarea value={moTa} onChange={e=>setMoTa(e.target.value)} />
      </label>

      <label> Hình ảnh (URL)
        <input type="text" value={image} onChange={e=>setImage(e.target.value)} />
      </label>

      <div className="form-actions">
        <button type="submit">{editing ? 'Cập nhật' : 'Thêm'}</button>
        <button type="button" onClick={()=> navigate(-1)}>Hủy</button>
      </div>
    </form>
  )
}
