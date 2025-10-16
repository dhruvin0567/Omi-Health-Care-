import axios from 'axios'
import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

const Productline = () => {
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

      // Map form fields to match your schema
      formData.append('title', data.title)
      formData.append('sub_title', data.sub_title)
      formData.append('para1', data.para1)
      formData.append('price', data.price)
      formData.append('para2', data.para2)
      formData.append('price2', data.price2)
      formData.append('btn_text', data.btn_text)
      formData.append('productline_img', data.productline_img[0])

      const response = await axios.post('http://localhost:1000/productline', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      console.log(response.data)
      alert('Productline created successfully')
      reset()
      navigate('/theme/HOMEPAGE/Productline/ProductlineList')
    } catch (error) {
      console.error('Error creating productline section:', error)
      alert('Failed to create productline section. Please try again.')
    }
  }

  return (
    <div className="container">
      <h1 className="text-center my-4">Create Product Line</h1>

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

export default Productline
