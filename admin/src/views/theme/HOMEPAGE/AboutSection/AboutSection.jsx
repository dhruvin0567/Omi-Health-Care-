import axios from 'axios'
import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

const AboutSection = () => {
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

      const title = formData.append('title', data.title)
      const title2 = formData.append('title2', data.title2)
      const sub_title = formData.append('subtitle', data.subtitle)
      const para = formData.append('para', data.para)
      const img = formData.append('img', data.img[0])

      const response = await axios.post('http://localhost:1000/about', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      console.log(response.data)
      alert('About section created successfully')
      reset()
      navigate('/theme/HOMEPAGE/AboutSections/AboutList')
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="container">
      <h1 className="text-center my-4">Create About Section</h1>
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
          <input
            type="file"
            accept=".jpg, .jpeg, .png, .gif"
            className="form-control"
            {...register('img', { required: 'Image is required' })}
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

export default AboutSection
