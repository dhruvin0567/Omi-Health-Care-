import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'

const HeroSectionEdit = () => {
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
      const response = await axios.get('http://localhost:1000/hero')
      const allData = response.data
      const data = allData.find((item) => item._id === id)
      console.log('Found data:', data)

      if (!data) {
        setError('Hero section not found')
        return
      }

      // Set form values with proper field names
      setValue('rating_text', data.rating_text || '')
      setValue('hero_text1', data.hero_text1 || '')
      setValue('hero_text2', data.hero_text2 || '')
      setValue('hero_text3', data.hero_text3 || '')
      setValue('hero_para1', data.hero_para1 || '')
      setValue('hero_para2', data.hero_para2 || '')
      setValue('price_info', data.price_info || '')
      setValue('btn_text', data.btn_text || '')
      setValue('text', data.text || '')

      setCurrentImage(data.hero_img || null)
      setError(null)
    } catch (error) {
      console.error('Error fetching data:', error)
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
      formData.append('rating_text', data.rating_text)
      formData.append('hero_text1', data.hero_text1) // Fixed: was 'hero_text'
      formData.append('hero_text2', data.hero_text2)
      formData.append('hero_text3', data.hero_text3)
      formData.append('hero_para1', data.hero_para1) // Fixed: was 'hero_para'
      formData.append('hero_para2', data.hero_para2)
      formData.append('price_info', data.price_info)
      formData.append('btn_text', data.btn_text)
      formData.append('text', data.text)

      // Only append image if a new one is selected
      if (data.hero_img && data.hero_img[0]) {
        formData.append('hero_img', data.hero_img[0])
      }

      const response = await axios.put(`http://localhost:1000/hero/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })

      console.log(response.data)
      alert('Hero section updated successfully')
      navigate('/theme/HOMEPAGE/HeroSections/HeroList')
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
        <h1>Edit Hero Section</h1>
        <button
          className="btn btn-secondary"
          onClick={() => navigate('/theme/HOMEPAGE/HeroSections/HeroList')}
        >
          Back to List
        </button>
      </div>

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
          ></textarea>
          {errors.hero_para1 && <span className="text-danger">{errors.hero_para1.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">Hero Paragraph 2</label>
          <textarea
            className="form-control"
            rows="3"
            {...register('hero_para2', { required: 'Hero paragraph 2 is required' })}
          ></textarea>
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

          {/* Show current image if exists */}
          {currentImage && (
            <div className="mb-2">
              <p className="text-muted">Current Image:</p>
              <img
                src={`http://localhost:1000/uploads/${currentImage}`}
                alt="Current Hero"
                style={{ width: '200px', height: '120px', objectFit: 'cover' }}
                className="rounded border"
              />
            </div>
          )}

          <input
            type="file"
            accept=".jpg,.jpeg,.png,.gif"
            className="form-control"
            {...register('hero_img')}
          />
          <small className="form-text text-muted">Leave empty to keep the current image</small>
          {errors.hero_img && <span className="text-danger">{errors.hero_img.message}</span>}
        </div>

        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
          {/* <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/theme/HOMEPAGE/HeroSections/HeroList')}
          >
            Cancel
          </button> */}
        </div>
      </form>
    </div>
  )
}

export default HeroSectionEdit
