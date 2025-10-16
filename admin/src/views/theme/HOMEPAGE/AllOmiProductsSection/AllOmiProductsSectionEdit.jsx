import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'

const AllOmiProductsSectionEdit = () => {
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
  const fetchingData = async () => {
    try {
      setLoading(true)
      const response = await axios.get('http://localhost:1000/omiProducts')
      const allData = response.data
      const data = allData.find((item) => item._id === id)

      if (!data) {
        setError('Omi Product section not found')
        return
      }

      setValue('productBadge', data.productBadge || '')
      setValue('productTitle1', data.productTitle1 || '')
      setValue('productTitle2', data.productTitle2 || '')
      setValue('price', data.price || '')
      setValue('shippingInfo1', data.shippingInfo1 || '')
      setValue('shippingInfo2', data.shippingInfo2 || '')
      setValue('btntext', data.btntext || '')
      setCurrentImage(data.productImg || null)
      setError(null)
    } catch (error) {
      console.error('Error fetching data:', error)
      setError('Failed to fetch data')
    } finally {
      setLoading(false)
    }
  }

  // Submit updated data
  const onSubmit = async (data) => {
    try {
      const formData = new FormData()
      formData.append('productBadge', data.productBadge)
      formData.append('productTitle1', data.productTitle1)
      formData.append('productTitle2', data.productTitle2)
      formData.append('price', data.price)
      formData.append('shippingInfo1', data.shippingInfo1)
      formData.append('shippingInfo2', data.shippingInfo2)
      formData.append('btntext', data.btntext)

      // Append image only if new file selected
      if (data.productImg && data.productImg.length > 0) {
        formData.append('productImg', data.productImg[0])
      }

      const response = await axios.put(`http://localhost:1000/omiProducts/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })

      alert('Omi Product section updated successfully')
      navigate('/theme/HOMEPAGE/AllOmiProductsSection/AllOmiProductsSectionList')
    } catch (error) {
      console.error('Error updating data:', error)
      alert('Failed to update Omi Product section. Please check if the update endpoint exists.')
    }
  }

  useEffect(() => {
    if (id) {
      fetchingData()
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
        <button className="btn btn-outline-danger ms-3" onClick={fetchingData}>
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="container">
      <h1 className="text-center my-4">Edit Omi Product</h1>
      <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
        <div className="mb-3">
          <label className="form-label">Product Badge</label>
          <input
            type="text"
            className="form-control"
            {...register('productBadge', { required: 'Product Badge is required' })}
          />
          {errors.productBadge && (
            <span className="text-danger">{errors.productBadge.message}</span>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label">Product Title 1</label>
          <input
            type="text"
            className="form-control"
            {...register('productTitle1', { required: 'Product Title 1 is required' })}
          />
          {errors.productTitle1 && (
            <span className="text-danger">{errors.productTitle1.message}</span>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label">Product Title 2</label>
          <input
            type="text"
            className="form-control"
            {...register('productTitle2', { required: 'Product Title 2 is required' })}
          />
          {errors.productTitle2 && (
            <span className="text-danger">{errors.productTitle2.message}</span>
          )}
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
          <label className="form-label">Shipping Info 1</label>
          <input
            type="text"
            className="form-control"
            {...register('shippingInfo1', { required: 'Shipping Info 1 is required' })}
          />
          {errors.shippingInfo1 && (
            <span className="text-danger">{errors.shippingInfo1.message}</span>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label">Shipping Info 2</label>
          <input
            type="text"
            className="form-control"
            {...register('shippingInfo2', { required: 'Shipping Info 2 is required' })}
          />
          {errors.shippingInfo2 && (
            <span className="text-danger">{errors.shippingInfo2.message}</span>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label">Button Text</label>
          <input
            type="text"
            className="form-control"
            {...register('btntext', { required: 'Button Text is required' })}
          />
          {errors.btntext && <span className="text-danger">{errors.btntext.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">Product Image</label>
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
            accept=".jpg, .jpeg, .png, .gif"
            className="form-control"
            {...register('productImg')}
          />
          {errors.productImg && <span className="text-danger">{errors.productImg.message}</span>}
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  )
}

export default AllOmiProductsSectionEdit
