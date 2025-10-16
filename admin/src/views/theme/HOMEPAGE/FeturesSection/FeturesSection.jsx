import axios from 'axios'
import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

const FeaturesSection = () => {
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const onSubmit = async (data) => {
    try {
      const transformedData = {
        icon: data.icon,
        title: data.title,
        subtitle: data.Subtitle,
      }

      const response = await axios.post('http://localhost:1000/features', transformedData, {
        headers: {
          'Content-Type': 'application/json',
        },
      })

      console.log(response.data)
      alert('Feature section created successfully')
      reset()
      navigate('/theme/HOMEPAGE/FeturesSection/FeturesSectionList')
    } catch (error) {
      console.error('Error creating Feature section:', error)
      alert('Failed to create Feature section. Please try again.')
    }
  }

  return (
    <div className="container">
      <h1 className="text-center my-4">Create Feature Section</h1>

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
          <input
            className="form-control"
            rows="3"
            {...register('Subtitle', { required: 'Subtitle is required' })}
          />
          {errors.Subtitle && <span className="text-danger">{errors.Subtitle.message}</span>}
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  )
}

export default FeaturesSection
