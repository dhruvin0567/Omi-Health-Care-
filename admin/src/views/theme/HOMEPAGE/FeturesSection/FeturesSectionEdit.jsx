import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'

const FetureSectionEdit = () => {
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
      const responses = await axios.get('http://localhost:1000/features')
      const allData = responses.data
      const data = allData.find((item) => item._id === id)

      console.log(responses.data)

      if (!data) {
        setError('Feature section not found')
        return
      }

      // Set form values with correct casing
      setValue('icon', data.icon || '')
      setValue('title', data.title || '')
      setValue('subtitle', data.subtitle || '') // Fixed: consistent lowercase
      setError(null)
    } catch (error) {
      console.error('Error fetching data:', error)
      setError('Failed to fetch feature section data')
    } finally {
      setLoading(false) // Added: Always set loading to false
    }
  }

  // Update data
  const onSubmit = async (data) => {
    try {
      const transformedData = {
        icon: data.icon,
        title: data.title,
        subtitle: data.subtitle, // Fixed: consistent lowercase
      }

      const response = await axios.put(`http://localhost:1000/features/${id}`, transformedData, {
        headers: {
          'Content-Type': 'application/json', // Fixed: correct content type
        },
      })

      console.log(response.data)
      alert('Feature section updated successfully')
      navigate('/theme/HOMEPAGE/FeturesSection/FeturesSectionList')
    } catch (error) {
      console.error('Error updating data:', error)
      alert('Failed to update feature section. Please check if the update endpoint exists.')
    }
  }

  useEffect(() => {
    if (id) {
      fetchingData()
    }
  }, [id])

  // Show loading state
  if (loading) {
    return (
      <div className="container">
        <div className="text-center my-4">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p>Loading feature section data...</p>
        </div>
      </div>
    )
  }

  // Show error state
  if (error) {
    return (
      <div className="container">
        <div className="alert alert-danger my-4">
          <h4>Error</h4>
          <p>{error}</p>
          <button
            className="btn btn-secondary"
            onClick={() => navigate('/theme/HOMEPAGE/FeturesSection/FeturesSectionList')}
          >
            Back to List
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="container">
        <h1 className="my-4">Edit Feature Section</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-3">
            <label className="form-label">Icon</label>
            <input
              type="text"
              className="form-control"
              {...register('icon', { required: 'Icon is required' })}
            />
            {errors.icon && <span className="text-danger">{errors.icon.message}</span>}
          </div>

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
            <label className="form-label">Subtitle</label>
            <textarea
              className="form-control"
              rows="3"
              {...register('subtitle', { required: 'Subtitle is required' })}
            />
            {errors.subtitle && <span className="text-danger">{errors.subtitle.message}</span>}
          </div>

          <div className="mb-3">
            <button type="submit" className="btn btn-primary me-2">
              Submit
            </button>
            {/* <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate('/theme/HOMEPAGE/FeturesSection/FeturesSectionList')}
            >
              Cancel
            </button> */}
          </div>
        </form>
      </div>
    </div>
  )
}

export default FetureSectionEdit
