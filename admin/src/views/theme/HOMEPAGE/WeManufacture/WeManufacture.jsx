import axios from 'axios'
import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

const WeManufacture = () => {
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

      formData.append('headingTitle', data.headingTitle)
      formData.append('cardText', data.cardText)

      if (data.cardImg && data.cardImg[0]) {
        formData.append('cardImg', data.cardImg[0]) // Most common
      }

      // Debug: Log FormData contents
      console.log('FormData contents:')
      for (let [key, value] of formData.entries()) {
        console.log(key, value)
      }

      const response = await axios.post('http://localhost:1000/manufacture', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })

      console.log(response.data)
      alert('WeManufacture created successfully')
      reset()
      navigate('/theme/HOMEPAGE/WeManufacture/WeManufactureList')
    } catch (error) {
      console.error('Full error:', error)
      console.error('Error response:', error.response)
      console.error('Error response data:', error.response?.data)
      console.error('Error response status:', error.response?.status)

      // Better error handling
      if (error.response?.status === 500) {
        alert(`Server error: ${error.response?.data?.error || 'Unknown server error'}`)
      } else if (error.response?.status === 400) {
        alert(`Bad request: ${error.response?.data?.error || 'Invalid data sent'}`)
      } else {
        alert(`Error: ${error.response?.data?.message || error.message || 'Something went wrong'}`)
      }
    }
  }

  return (
    <div className="container">
      <h1 className="my-4">Create We Manufacture Section</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
          <label className="form-label">Heading Title</label>
          <input type="text" className="form-control" {...register('headingTitle')} />
        </div>

        <div className="mb-3">
          <label className="form-label">Card Image</label>
          <input
            type="file"
            className="form-control"
            accept="image/*"
            {...register('cardImg', { required: 'Card Image is required' })}
          />
          {errors.cardImg && <span className="text-danger">{errors.cardImg.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">Card Text</label>
          <input
            className="form-control"
            rows="3"
            {...register('cardText', { required: 'Card Text is required' })}
          />
          {errors.cardText && <span className="text-danger">{errors.cardText.message}</span>}
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  )
}

export default WeManufacture
