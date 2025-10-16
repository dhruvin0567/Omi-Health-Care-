import axios from 'axios'
import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

const HeroSection = () => {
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
      formData.append('rating_text', data.rating_text)
      formData.append('hero_text1', data.hero_text1)
      formData.append('hero_text2', data.hero_text2)
      formData.append('hero_text3', data.hero_text3)
      formData.append('hero_para1', data.hero_para1)
      formData.append('hero_para2', data.hero_para2)
      formData.append('price_info', data.price_info)
      formData.append('btn_text', data.btn_text)
      formData.append('text', data.text)
      formData.append('hero_img', data.hero_img[0])

      const response = await axios.post('http://localhost:1000/hero', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      console.log(response.data)
      alert('Hero section created successfully')
      reset()
      navigate('/theme/HOMEPAGE/HeroSections/HeroList')
    } catch (error) {
      console.error('Error creating hero section:', error)
      alert('Failed to create hero section. Please try again.')
    }
  }

  return (
    <div className="container">
      <h1 className="text-center my-4">Create Hero Section</h1>

      <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
        <div className="mb-3">
          <label className="form-label">Rating Text</label>
          <input
            type="text"
            className="form-control"
            {...register('rating_text', { required: 'Rating text is required' })}
          />
          {errors.rating_text && <span className="text-danger">{errors.rating_text.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">Hero Text 1</label>
          <input
            type="text"
            className="form-control"
            {...register('hero_text1', { required: 'Hero text 1 is required' })}
          />
          {errors.hero_text1 && <span className="text-danger">{errors.hero_text1.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">Hero Text 2</label>
          <input
            type="text"
            className="form-control"
            {...register('hero_text2', { required: 'Hero text 2 is required' })}
          />
          {errors.hero_text2 && <span className="text-danger">{errors.hero_text2.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">Hero Text 3</label>
          <input
            type="text"
            className="form-control"
            {...register('hero_text3', { required: 'Hero text 3 is required' })}
          />
          {errors.hero_text3 && <span className="text-danger">{errors.hero_text3.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">Hero Paragraph 1</label>
          <textarea
            className="form-control"
            rows="3"
            {...register('hero_para1', { required: 'Hero paragraph 1 is required' })}
          />
          {errors.hero_para1 && <span className="text-danger">{errors.hero_para1.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">Hero Paragraph 2</label>
          <textarea
            className="form-control"
            rows="3"
            {...register('hero_para2', { required: 'Hero paragraph 2 is required' })}
          />
          {errors.hero_para2 && <span className="text-danger">{errors.hero_para2.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">Price Info</label>
          <input
            type="text"
            className="form-control"
            {...register('price_info', { required: 'Price info is required' })}
          />
          {errors.price_info && <span className="text-danger">{errors.price_info.message}</span>}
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
          <label className="form-label">Text</label>
          <input
            type="text"
            className="form-control"
            {...register('text', { required: 'Text is required' })}
          />
          {errors.text && <span className="text-danger">{errors.text.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">Hero Image</label>
          <input
            type="file"
            accept=".jpg,.jpeg,.png,.gif"
            className="form-control"
            {...register('hero_img', { required: 'Hero image is required' })}
          />
          {errors.hero_img && <span className="text-danger">{errors.hero_img.message}</span>}
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  )
}

export default HeroSection
