import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'

const TreandingProductEdit = () => {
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
      const response = await axios.get('http://localhost:1000/ourtreandingProduct')
      const allData = response.data
      const data = allData.find((item) => item._id === id)
      console.log('Found data:', data)

      if (!data) {
        setError('Treanding product not found')
        return
      }

      // Set form values with proper field names
      setValue('roundText', data.roundText || '')
      setValue('cardTitle', data.cardTitle || '')
      setValue('cardText', data.cardText || '')
      setValue('cardPrice', data.cardPrice || '')
      setValue('cardPricetwo', data.cardPricetwo || '')
      setValue('Line1', data.Line1 || '')
      setValue('Line2', data.Line2 || '')
      setValue('buttonText', data.buttonText || '')
      setValue('Text1', data.Text1 || '')
      setValue('Text2', data.Text2 || '')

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

      // Fixed field mappings to match API expectations
      formData.append('roundText', data.roundText)
      formData.append('cardTitle', data.cardTitle) // Fixed: was 'hero_text'
      formData.append('cardText', data.cardText)
      formData.append('cardPrice', data.cardPrice)
      formData.append('cardPricetwo', data.cardPricetwo) // Fixed: was 'hero_para'
      formData.append('Line1', data.Line1)
      formData.append('Line2', data.Line2)
      formData.append('buttonText', data.buttonText)
      formData.append('Text1', data.Text1)
      formData.append('Text2', data.Text2)

      // Only append image if a new one is selected
      if (data.img && data.img[0]) {
        formData.append('img', data.img[0])
      }

      const response = await axios.put(
        `http://localhost:1000/ourtreandingProduct/${id}`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        },
      )

      console.log(response.data)
      alert('Treanding product updated successfully')
      navigate('/theme/HOMEPAGE/TreandingProduct/TreandingProductList')
    } catch (error) {
      console.error('Error updating data:', error)
      alert('Failed to update treanding product. Please check if the update endpoint exists.')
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
      <h1 className="text-center my-4">Edit Treanding Product</h1>
      <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
        <div className="mb-3">
          <label className="form-label">RoundText</label>
          <input
            type="text"
            className="form-control"
            {...register('roundText', { required: 'Round text is required' })}
          />
          {errors.roundText && <span className="text-danger">{errors.roundText.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">CardTitle</label>
          <input
            type="text"
            className="form-control"
            {...register('cardTitle', { required: 'Card Title is required' })}
          />
          {errors.cardTitle && <span className="text-danger">{errors.cardTitle.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">CardText</label>
          <input
            type="text"
            className="form-control"
            {...register('cardText', { required: 'Card Text is required' })}
          />
          {errors.cardText && <span className="text-danger">{errors.cardText.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">CardPrice</label>
          <input
            type="text"
            className="form-control"
            {...register('cardPrice', { required: 'Card Price is required' })}
          />
          {errors.cardPrice && <span className="text-danger">{errors.cardPrice.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">CardPriceTwo</label>
          <input
            type="text"
            className="form-control"
            {...register('cardPricetwo', { required: 'Card Price Two is required' })}
          />
          {errors.cardPricetwo && (
            <span className="text-danger">{errors.cardPricetwo.message}</span>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label">Line1</label>
          <input
            type="text"
            className="form-control"
            {...register('Line1', { required: 'Line1 is required' })}
          />
          {errors.Line1 && <span className="text-danger">{errors.Line1.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">Line2</label>
          <input
            type="text"
            className="form-control"
            {...register('Line2', { required: 'Line2 is required' })}
          />
          {errors.Line2 && <span className="text-danger">{errors.Line2.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">ButtonText</label>
          <input
            type="text"
            className="form-control"
            {...register('buttonText', { required: 'Button Text is required' })}
          />
          {errors.buttonText && <span className="text-danger">{errors.buttonText.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">Text1</label>
          <input
            type="text"
            className="form-control"
            {...register('Text1', { required: ' Text1 is required' })}
          />
          {errors.Text1 && <span className="text-danger">{errors.Text1.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">Text2</label>
          <input
            type="text"
            className="form-control"
            {...register('Text2', { required: ' Text2 is required' })}
          />
          {errors.Text2 && <span className="text-danger">{errors.Text2.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label">Image</label>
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
            {...register('img', { required: 'image is required' })}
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

export default TreandingProductEdit
