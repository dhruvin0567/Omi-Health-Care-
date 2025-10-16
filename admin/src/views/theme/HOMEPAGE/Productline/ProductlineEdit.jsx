import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'

const ProductlineEdit = () => {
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

  // Fetch existing data
  const fetchData = async () => {
    try {
      setLoading(true)
      const response = await axios.get('http://localhost:1000/productline')
      const allData = response.data
      const data = allData.find((item) => item._id === id)

      if (!data) {
        setError('Product line not found')
        return
      }

      // Set form values with proper field names
      setValue('title', data.title || '')
      setValue('sub_title', data.sub_title || '')
      setValue('para1', data.para1 || '')
      setValue('price', data.price || '')
      setValue('para2', data.para2 || '')
      setValue('price2', data.price2 || '')
      setValue('btn_text', data.btn_text || '')
      setCurrentImage(data.productline_img || null)
      setError(null)
    } catch (error) {
      console.log('Error fetching data:', error)
      setError('Failed to fetch data')
    } finally {
      setLoading(false)
    }
  }

  // Update data
  const onSubmit = async (data) => {
    try {
      const formData = new FormData()

      // Fixed field mappings to match API expectations
      formData.append('title', data.title)
      formData.append('sub_title', data.sub_title)
      formData.append('para1', data.para1)
      formData.append('price', data.price)
      formData.append('para2', data.para2)
      formData.append('price2', data.price2)
      formData.append('btn_text', data.btn_text)

      if (data.productline_img && data.productline_img[0]) {
        formData.append('productline_img', data.productline_img[0])
      }

      const response = await axios.put(`http://localhost:1000/productline/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })

      alert('Productline updated successfully')
      navigate('/theme/HOMEPAGE/Productline/ProductlineList')
    } catch (error) {
      console.error('Error updating data:', error)
      alert('Failed to update hero section. Please check if the update endpoint exists.')
    }
  }

  useEffect(() => {
    if (id) {
      fetchData()
    }
  }, [id])
  if (loading) {
    return (
      <div className="d-flex justify-content-center my-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="alert alert-danger my-5" role="alert">
        {error}
        <button className="btn btn-outline-danger ms-3" onClick={fetchData}>
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-center my-4">
        <h1>Edit Productline Section</h1>
        <button
          className="btn btn-secondary"
          onClick={() => navigate('/theme/HOMEPAGE/Productline/ProductlineList')}
        >
          Back to List
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
        <div className="mb-3">
          <label className="form-label">Title</label>
          <input
            type="text"
            className="form-control"
            {...register('title', { required: 'Title is required' })}
          />
          {errors.title && <span className="text-danger">{errors.title.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">Sub Title</label>
          <input
            type="text"
            className="form-control"
            {...register('sub_title', { required: 'Sub title is required' })}
          />
          {errors.sub_title && <span className="text-danger">{errors.sub_title.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">Paragraph 1</label>
          <textarea
            className="form-control"
            rows="3"
            {...register('para1', { required: 'Paragraph 1 is required' })}
          />
          {errors.para1 && <span className="text-danger">{errors.para1.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">Price</label>
          <input
            type="text"
            className="form-control"
            {...register('price', { required: 'Price is required' })}
          />
          {errors.price && <span className="text-danger">{errors.price.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">Paragraph 2</label>
          <textarea
            className="form-control"
            rows="3"
            {...register('para2', { required: 'Paragraph 2 is required' })}
          />
          {errors.para2 && <span className="text-danger">{errors.para2.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">Price 2</label>
          <input
            type="text"
            className="form-control"
            {...register('price2', { required: 'Price 2 is required' })}
          />
          {errors.price2 && <span className="text-danger">{errors.price2.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">Button Text</label>
          <input
            type="text"
            className="form-control"
            {...register('btn_text', { required: 'Button text is required' })}
          />
          {errors.btn_text && <span className="text-danger">{errors.btn_text.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">Product Line Image</label>
          {currentImage && (
            <div className="mb-2">
              <p className="text-muted">Current Image:</p>
              <img
                src={`http://localhost:1000/uploads/${currentImage}`}
                alt="Current"
                style={{ width: '150px', height: '100px', objectFit: 'cover' }}
                className="rounded border"
              />
            </div>
          )}

          <input
            type="file"
            accept=".jpg,.jpeg,.png,.gif"
            className="form-control"
            {...register('productline_img', { required: 'Product line image is required' })}
          />
          {errors.productline_img && (
            <span className="text-danger">{errors.productline_img.message}</span>
          )}
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  )
}

export default ProductlineEdit
