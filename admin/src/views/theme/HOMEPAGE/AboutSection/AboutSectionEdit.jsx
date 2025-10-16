import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'

const AboutSectionEdit = () => {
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
      const response = await axios.get('http://localhost:1000/about')
      const allData = response.data
      const data = allData.find((item) => item._id === id)

      if (!data) {
        setError('About section not found')
        return
      }

      setValue('title', data.title || '')
      setValue('title2', data.title2 || '')
      setValue('subtitle', data.sub_title || '')
      setValue('para', data.para || '')

      setCurrentImage(data.img || null)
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

      formData.append('title', data.title)
      formData.append('title2', data.title2)
      formData.append('subtitle', data.subtitle)
      formData.append('para', data.para)

      // Only append image if a new one is selected
      if (data.img && data.img[0]) {
        formData.append('img', data.img[0])
      }

      const response = await axios.put(`http://localhost:1000/about/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })

      console.log(response.data)
      alert('About section updated successfully')
      navigate('/theme/HOMEPAGE/AboutSections/AboutList')
    } catch (error) {
      console.error('Error updating data:', error)
      alert('Failed to update about section. Please check if the update endpoint exists.')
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
        <h1>Edit About Section</h1>
        <button
          className="btn btn-secondary"
          onClick={() => navigate('/theme/HOMEPAGE/AboutSections/AboutList')}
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
          <label className="form-label">Title 2</label>
          <input
            type="text"
            className="form-control"
            {...register('title2', { required: 'Title 2 is required' })}
          />
          {errors.title2 && <span className="text-danger">{errors.title2.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">Subtitle</label>
          <input
            type="text"
            className="form-control"
            {...register('subtitle', { required: 'Subtitle is required' })}
          />
          {errors.subtitle && <span className="text-danger">{errors.subtitle.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">Paragraph</label>
          <textarea
            className="form-control"
            rows="3"
            {...register('para', { required: 'Paragraph is required' })}
          ></textarea>
          {errors.para && <span className="text-danger">{errors.para.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">Image</label>

          {/* Show current image if exists */}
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
            {...register('img')}
          />
          <small className="form-text text-muted">Leave empty to keep the current image</small>
          {errors.img && <span className="text-danger">{errors.img.message}</span>}
        </div>

        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
          {/* <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/theme/HOMEPAGE/AboutSections/AboutList')}
          >
            Cancel
          </button> */}
        </div>
      </form>
    </div>
  )
}

export default AboutSectionEdit
