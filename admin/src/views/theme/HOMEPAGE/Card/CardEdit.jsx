import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'

const CardEdit = () => {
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
      const response = await axios.get('http://localhost:1000/card')
      const allData = response.data
      const data = allData.find((item) => item._id === id)

      if (!data) {
        setError('Card not found')
        return
      }

      setValue('roundtext', data.roundtext || '')
      setValue('card_title', data.card_title || '')
      setValue('card_text', data.card_text || '')
      setValue('card_price', data.card_price || '')
      setValue('card_price_two', data.card_price_two || '')
      setValue('line1', data.line1 || '')
      setValue('line2', data.line2 || '')
      setValue('btn_text', data.btn_text || '')
      setValue('text1', data.text1 || '')
      setValue('text2', data.text2 || '')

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

      formData.append('roundtext', data.roundtext)
      formData.append('card_title', data.card_title)
      formData.append('card_text', data.card_text)
      formData.append('card_price', data.card_price)
      formData.append('card_price_two', data.card_price_two)
      formData.append('line1', data.line1)
      formData.append('line2', data.line2)
      formData.append('btn_text', data.btn_text)
      formData.append('text1', data.text1)
      formData.append('text2', data.text2)

      // Only append image if a new one is selected
      if (data.img && data.img[0]) {
        formData.append('img', data.img[0])
      }

      const response = await axios.put(`http://localhost:1000/card/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })

      console.log(response.data)
      alert('Card updated successfully')
      navigate('/theme/HOMEPAGE/Card/CardList')
    } catch (error) {
      console.error('Error updating data:', error)
      alert('Failed to update Card. Please check if the update endpoint exists.')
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
    <div>
      <div className="container">
        <h1 className="text-center my-4">Edit Card</h1>

        <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
          <div className="mb-3">
            <label className="form-label">Round Text</label>
            <input
              type="text"
              className="form-control"
              {...register('roundtext', { required: 'roundtext is required' })}
            />
            {errors.roundtext && <span className="text-danger">{errors.roundtext.message}</span>}
          </div>

          <div className="mb-3">
            <label className="form-label">Card Title</label>
            <input
              type="text"
              className="form-control"
              {...register('card_title', { required: 'Card Title is required' })}
            />
            {errors.card_title && <span className="text-danger">{errors.card_title.message}</span>}
          </div>

          <div className="mb-3">
            <label className="form-label">Card Text</label>
            <input
              type="text"
              className="form-control"
              {...register('card_text', { required: 'Card Text is required' })}
            />
            {errors.card_text && <span className="text-danger">{errors.card_text.message}</span>}
          </div>

          <div className="mb-3">
            <label className="form-label">Card Price</label>
            <input
              type="text"
              className="form-control"
              {...register('card_price', { required: 'Card Price is required' })}
            />
            {errors.card_price && <span className="text-danger">{errors.card_price.message}</span>}
          </div>

          <div className="mb-3">
            <label className="form-label">Card Price Two</label>
            <input
              type="text"
              className="form-control"
              {...register('card_price_two', { required: 'Card Price Two is required' })}
            />
            {errors.card_price_two && (
              <span className="text-danger">{errors.card_price_two.message}</span>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label">Line 1</label>
            <input
              type="text"
              className="form-control"
              {...register('line1', { required: 'Line1 is required' })}
            />
            {errors.line1 && <span className="text-danger">{errors.line1.message}</span>}
          </div>

          <div className="mb-3">
            <label className="form-label">Line 2</label>
            <input
              type="text"
              className="form-control"
              {...register('line2', { required: 'Line2 is required' })}
            />
            {errors.line2 && <span className="text-danger">{errors.line2.message}</span>}
          </div>

          <div className="mb-3">
            <label className="form-label">Button Text</label>
            <input
              type="text"
              className="form-control"
              {...register('btn_text', { required: 'Button Text is required' })}
            />
            {errors.btn_text && <span className="text-danger">{errors.btn_text.message}</span>}
          </div>

          <div className="mb-3">
            <label className="form-label">Text1</label>
            <input
              type="text"
              className="form-control"
              {...register('text1', { required: 'Text1 is required' })}
            />
            {errors.text1 && <span className="text-danger">{errors.text1.message}</span>}
          </div>

          <div className="mb-3">
            <label className="form-label">Text2</label>
            <input
              type="text"
              className="form-control"
              {...register('text2', { required: 'Text2 is required' })}
            />
            {errors.text2 && <span className="text-danger">{errors.text2.message}</span>}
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
              accept=".jpg,.jpeg,.png,.gif"
              className="form-control"
              {...register('img', { required: 'image is required' })}
            />
            {errors.img && <span className="text-danger">{errors.img.message}</span>}
          </div>

          <button type="submit" className="btn btn-primary">
            Submit
          </button>
        </form>
      </div>
    </div>
  )
}

export default CardEdit
