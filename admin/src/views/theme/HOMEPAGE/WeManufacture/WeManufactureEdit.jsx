import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'

const WeManufactureEdit = () => {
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

  const fetchData = async () => {
    try {
      setLoading(true)
      const response = await axios.get('http://localhost:1000/manufacture')
      const allData = response.data
      const data = allData.find((item) => item._id === id)

      if (!data) {
        setError('Manufacture section not found')
        return
      }

      setValue('headingTitle', data.headingTitle || '')
      setCurrentImage(data.cardImg || null)
      setValue('cardText', data.cardText || '')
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

      formData.append('headingTitle', data.headingTitle)
      formData.append('cardText', data.cardText)

      // Only append image if a new one is selected
      if (data.cardImg && data.cardImg[0]) {
        formData.append('cardImg', data.cardImg[0])
      }

      await axios.put(`http://localhost:1000/manufacture/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })

      alert('Manufacture Section updated successfully')
      navigate('/theme/HOMEPAGE/WeManufacture/WeManufactureList')
    } catch (error) {
      console.error('Error updating data:', error)
      alert('Failed to update about section. Please check if the update endpoint exists.')
    }
  }

  useEffect(() => {
    if (id) {
      fetchData()
    }
  }, [])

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
      <h1 className="my-4">Create We Manufacture Section</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
          <label className="form-label">Heading Title</label>
          <input type="text" className="form-control" {...register('headingTitle')} />
        </div>

        <div className="mb-3">
          <label className="form-label">Card Image</label>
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

export default WeManufactureEdit
