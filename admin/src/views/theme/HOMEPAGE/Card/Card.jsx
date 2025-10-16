import axios from 'axios'
import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

const Card = () => {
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
      formData.append('img', data.img[0])

      const response = await axios.post('http://localhost:1000/card', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      console.log(response.data)
      alert('Card created successfully')
      reset()
      navigate('/theme/HOMEPAGE/Card/CardList')
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="container">
      <h1 className="text-center my-4">Create Card</h1>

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

export default Card
