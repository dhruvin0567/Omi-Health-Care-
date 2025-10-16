import axios from 'axios'
import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

const TreandingProduct = () => {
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

      // Fixed field mappings to match API expectations
      formData.append('roundText', data.roundText)
      formData.append('cardTitle', data.cardTitle)
      formData.append('cardText', data.cardText)
      formData.append('cardPrice', data.cardPrice)
      formData.append('cardPricetwo', data.cardPricetwo)
      formData.append('Line1', data.Line1)
      formData.append('Line2', data.Line2)
      formData.append('buttonText', data.buttonText)
      formData.append('Text1', data.Text1)
      formData.append('Text2', data.Text2)
      formData.append('img', data.img[0])

      const response = await axios.post('http://localhost:1000/ourtreandingProduct', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      console.log(response.data)
      alert('Our Treanding Product created successfully')
      reset()
      navigate('/theme/HOMEPAGE/TreandingProduct/TreandingProductList')
    } catch (error) {
      console.error('Error creating TreandingProduct:', error)
      alert('Failed to create  TreandingProduct. Please try again.')
    }
  }

  return (
    <div className="container">
      <h1 className="text-center my-4">Create Treanding Product</h1>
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

export default TreandingProduct
