import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const CardList = () => {
  const [showData, setShowData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  // Fetch data from API
  const fetchingData = async () => {
    try {
      setLoading(true)
      const response = await axios.get('http://localhost:1000/card')
      setShowData(response.data)
      setError(null)
    } catch (error) {
      console.error('Error fetching data:', error)
      setError('Failed to fetch data')
    } finally {
      setLoading(false)
    }
  }

  // Delete function with confirmation
  const deleteData = async (id) => {
    if (window.confirm('Are you sure you want to delete this Card ?')) {
      try {
        const res = await axios.delete(`http://localhost:1000/card/${id}`)
        console.log('Deleted:', res.data)
        alert('Card deleted successfully')
        fetchingData()
      } catch (error) {
        console.error('Error deleting item:', error.response?.data || error.message)
        alert('Failed to delete Card')
      }
    }
  }

  // Fetch data on component mount
  useEffect(() => {
    fetchingData()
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
        <button className="btn btn-outline-danger ms-3" onClick={fetchingData}>
          Retry
        </button>
      </div>
    )
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Card List</h1>
        <button className="btn btn-success" onClick={() => navigate('/theme/HOMEPAGE/Card/Card')}>
          Add New Card
        </button>
      </div>

      {showData.length === 0 ? (
        <div className="alert alert-info" role="alert">
          No data found. Please add some about sections first.
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>RoundText</th>
                <th>Card Title</th>
                <th>Card Text</th>
                <th>Card Price</th>
                <th>Card Price Two</th>
                <th>Line1</th>
                <th>Line2</th>
                <th>Button Text</th>
                <th>Text1</th>
                <th>Text2</th>
                <th>Image</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {showData.map((item, index) => {
                console.log(item, 'this is item')
                return (
                  <tr key={item.id || index}>
                    <td>{index + 1}</td>
                    <td>{item.roundtext || 'N/A'}</td>
                    <td>{item.card_title || 'N/A'}</td>
                    <td>{item.card_text || 'N/A'}</td>
                    <td>{item.card_price || 'N/A'}</td>
                    <td>{item.card_price_two || 'N/A'}</td>
                    <td>{item.line1 || 'N/A'}</td>
                    <td>{item.line2 || 'N/A'}</td>
                    <td>{item.btn_text || 'N/A'}</td>
                    <td>{item.text1 || 'N/A'}</td>
                    <td>{item.text2 || 'N/A'}</td>
                    <td>
                      {item.img ? (
                        <img
                          src={`http://localhost:1000/uploads/${item.img}`}
                          alt="About"
                          style={{ width: '80px', height: '60px', objectFit: 'cover' }}
                          className="rounded"
                        />
                      ) : (
                        'No Image'
                      )}
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <i
                          className="fa-solid fa-pen-to-square text-primary cursor-pointer"
                          style={{ cursor: 'pointer' }}
                          onClick={() => navigate(`/theme/HOMEPAGE/Card/CardEdit/${item._id}`)}
                          title="Edit"
                        ></i>
                        <i
                          className="fa-solid fa-trash text-danger cursor-pointer"
                          style={{ cursor: 'pointer' }}
                          onClick={() => deleteData(item._id)}
                          title="Delete"
                        ></i>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default CardList
