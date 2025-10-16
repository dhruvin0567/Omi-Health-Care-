import axios from 'axios'
import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

const AllOmiProductsSection = () => {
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
      formData.append('productBadge', data.productBadge)
      formData.append('productTitle1', data.productTitle1)
      formData.append('productTitle2', data.productTitle2)
      formData.append('price', data.price)
      formData.append('shippingInfo1', data.shippingInfo1)
      formData.append('shippingInfo2', data.shippingInfo2)
      formData.append('btntext', data.btntext)

      if (data.productImg && data.productImg.length > 0) {
        formData.append('productImg', data.productImg[0])
      }

      const response = await axios.post('http://localhost:1000/omiProducts', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })

      alert('Omi Product created successfully')
      reset()
      navigate('/theme/HOMEPAGE/AllOmiProductsSection/AllOmiProductsSectionList')
    } catch (error) {
      console.error('Error creating Omi Product:', error)
      alert('Failed to create Omi Product. Please try again.')
    }
  }

  return (
    <div className="container">
      <h1 className="text-center my-4">Create All Omi Products</h1>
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
          <input
            type="file"
            accept=".jpg, .jpeg, .png, .gif"
            className="form-control"
            {...register('productImg', { required: 'Image is required' })}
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

export default AllOmiProductsSection
