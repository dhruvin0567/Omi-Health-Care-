import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'

const MiniCardsEdit = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [currentImage, setCurrentImage] = useState(null)

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm()

  useEffect(() => {
    if (id) {
      fetchData()
    }
  }, [id])

  const fetchData = async () => {
    try {
      setLoading(true)
      const response = await axios.get('http://localhost:1000/minicard')
      const allData = response.data
      const data = allData.find((item) => item._id === id)

      if (!data) {
        setError('Mini Card not found')
        return
      }

      setValue('product_title', data.product_title || '')
      setValue('product_title2', data.product_title2 || '')
      setValue('product_price', data.product_price || '')
      setValue('stock_info1', data.stock_info1 || '')
      setValue('stock_info2', data.stock_info2 || '')
      setValue('btn_text', data.btn_text || '')

      setCurrentImage(data.img || null)
      setError(null)
    } catch (error) {
      console.error('Error fetching data:', error)
      setError('Failed to fetch data')
    } finally {
      setLoading(false)
    }
  }

  const onSubmit = async (data) => {
    try {
      const formData = new FormData()
      formData.append('product_title', data.product_title)
      formData.append('product_title2', data.product_title2)
      formData.append('product_price', data.product_price)
      formData.append('stock_info1', data.stock_info1)
      formData.append('stock_info2', data.stock_info2)
      formData.append('btn_text', data.btn_text)

      if (data.img && data.img[0]) {
        formData.append('img', data.img[0])
      }

      const response = await axios.put(`http://localhost:1000/minicard/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })

      alert('Mini Card updated successfully')
      navigate('/theme/HOMEPAGE/MiniCards/MiniCardsList')
    } catch (error) {
      console.error('Error updating data:', error)
      alert('Failed to update Mini Card. Please check your API.')
    }
  }

  return (
    <div>
      <div className="container">
        <h1 className="text-center my-4">Edit Mini Card</h1>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
          <div className="mb-3">
            <label className="form-label">Product Title</label>
            <input
              type="text"
              className="form-control"
              {...register('product_title', { required: 'Product title is required' })}
            />
            {errors.product_title && (
              <span className="text-danger">{errors.product_title.message}</span>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label">Product Title 2</label>
            <input
              type="text"
              className="form-control"
              {...register('product_title2', { required: 'Product title 2 is required' })}
            />
            {errors.product_title2 && (
              <span className="text-danger">{errors.product_title2.message}</span>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label">Product Price</label>
            <input
              type="text"
              className="form-control"
              {...register('product_price', { required: 'Product price is required' })}
            />
            {errors.product_price && (
              <span className="text-danger">{errors.product_price.message}</span>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label">Stock Info 1</label>
            <input
              type="text"
              className="form-control"
              {...register('stock_info1', { required: 'Stock Info1 is required' })}
            />
            {errors.stock_info1 && (
              <span className="text-danger">{errors.stock_info1.message}</span>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label">Stock Info 2</label>
            <input
              type="text"
              className="form-control"
              {...register('stock_info2', { required: 'Stock Info2 is required' })}
            />
            {errors.stock_info2 && (
              <span className="text-danger">{errors.stock_info2.message}</span>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label">Button Text</label>
            <input
              type="text"
              className="form-control"
              {...register('btn_text', { required: 'Button Text is required' })}
            />
            {errors.btn_text && <span className="text-danger">{errors.btn_text.message}</span>}
          </div>

          <div className="mb-3">
            <label className="form-label">Card Image</label>
            {currentImage && (
              <div className="mb-2">
                <p className="text-muted">Current Image:</p>
                <img
                  src={`http://localhost:1000/uploads/${currentImage}`}
                  alt="Current"
                  style={{ width: '200px', height: '120px', objectFit: 'cover' }}
                  className="rounded border"
                />
              </div>
            )}
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.gif"
              className="form-control"
              {...register('img')} // Optional during edit
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Update
          </button>
        </form>
      </div>
    </div>
  )
}

export default MiniCardsEdit
