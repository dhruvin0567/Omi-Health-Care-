import axios from 'axios'
import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

const MiniCards = () => {
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const onSubmit = async (data) => {
    try {
      const formData = new FormData()

      // Fixed field mappings to match API expectations
      formData.append('product_title', data.product_title)
      formData.append('product_title2', data.product_title2)
      formData.append('product_price', data.product_price)
      formData.append('stock_info1', data.stock_info1)
      formData.append('stock_info2', data.stock_info2)
      formData.append('btn_text', data.btn_text)
      formData.append('img', data.img[0])

      const response = await axios.post('http://localhost:1000/minicard', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      console.log(response.data)
      alert('MiniCard created successfully')
      reset()
      navigate('/theme/HOMEPAGE/MiniCards/MiniCardsList')
    } catch (error) {
      console.error('Error creating Minicard section:', error)
      alert('Failed to create hero section. Please try again.')
    }
  }
  return (
    <div className="container">
      <h1 className="text-center my-4">Create Mini Card</h1>

      <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
        <div className="mb-3">
          <label className="form-label">ProductTitle</label>
          <input
            type="text"
            className="form-control"
            {...register('product_title', { required: 'product title is required' })}
          />
          {errors.product_title && (
            <span className="text-danger">{errors.product_title.message}</span>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label">ProductTitle2</label>
          <input
            type="text"
            className="form-control"
            {...register('product_title2', { required: 'product title 2 is required' })}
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
            {...register('product_price', { required: 'product price is required' })}
          />
          {errors.product_price && (
            <span className="text-danger">{errors.product_price.message}</span>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label">Stock Info1</label>
          <input
            type="text"
            className="form-control"
            {...register('stock_info1', { required: 'Stock Info1 is required' })}
          />
          {errors.stock_info1 && <span className="text-danger">{errors.stock_info1.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">Stock Info2</label>
          <input
            type="text"
            className="form-control"
            {...register('stock_info2', { required: 'Stock Info2 is required' })}
          />
          {errors.stock_info2 && <span className="text-danger">{errors.stock_info2.message}</span>}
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
          <input
            type="file"
            accept=".jpg,.jpeg,.png,.gif"
            className="form-control"
            {...register('img', { required: 'Card image is required' })}
          />
          {errors.img && <span className="text-danger">{errors.img.message}</span>}
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  )
}

export default MiniCards
