import axios from 'axios'
import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

const Footer = () => {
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

      formData.append('logoImage1', data.logoImage1[0])
      formData.append('logoImage2', data.logoImage2[0])
      formData.append('formTitle', data.formTitle)
      formData.append('formPara1', data.formPara1)
      formData.append('formPara2', data.formPara2)

      const response = await axios.post('http://localhost:1000/footer', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      console.log(response.data)
      alert('Footer created successfully')
      reset()
      navigate('/theme/HOMEPAGE/Footer/FooterList')
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <div className="container">
      <h1 className="text-center my-4">Create Footer</h1>

      <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
        <div className="mb-3">
          <label className="form-label">logoImage1</label>
          <input
            type="file"
            accept=".jpg, .jpeg, .png, .gif"
            className="form-control"
            {...register('logoImage1', { required: 'Image is required' })}
          />
          {errors.logoImage1 && <span className="text-danger">{errors.logoImage1.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">logoImage2</label>
          <input
            type="file"
            accept=".jpg, .jpeg, .png, .gif"
            className="form-control"
            {...register('logoImage2', { required: 'Image is required' })}
          />
          {errors.logoImage2 && <span className="text-danger">{errors.logoImage2.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">FormTitle</label>
          <input
            type="text"
            className="form-control"
            {...register('formTitle', { required: 'Form Title is required' })}
          />
          {errors.formTitle && <span className="text-danger">{errors.formTitle.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">FormPara1</label>
          <input
            type="text"
            className="form-control"
            {...register('formPara1', { required: 'FormPara 1 is required' })}
          />
          {errors.formPara1 && <span className="text-danger">{errors.formPara1.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">FormPara2</label>
          <input
            type="text"
            className="form-control"
            {...register('formPara2', { required: 'FormPara 2 is required' })}
          />
          {errors.formPara2 && <span className="text-danger">{errors.formPara2.message}</span>}
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  )
}

export default Footer
