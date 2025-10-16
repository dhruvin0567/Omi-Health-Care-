import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const MiniCardsList = () => {
  const [showData, setShowData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  // Fetch data from API
  const fetchingData = async () => {
    try {
      setLoading(true)
      const response = await axios.get('http://localhost:1000/minicard')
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
    if (window.confirm('Are you sure you want to delete this hero section?')) {
      try {
        await axios.delete(`http://localhost:1000/minicard/${id}`)
        alert('Mini Card deleted successfully')
        fetchingData()
      } catch (error) {
        console.error('Error deleting item:', error)
        alert('Failed to delete Mini Card')
      }
    }
  }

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
      <div>
        <div className="my-5">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1>Mini Card List</h1>
            <button
              className="btn btn-primary"
              onClick={() => navigate('/theme/HOMEPAGE/MiniCards/MiniCards')}
            >
              Add Mini Section
            </button>
          </div>

          {showData.length === 0 ? (
            <div className="alert alert-info" role="alert">
              No data found. Please add some Mini Card first.
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-bordered">
                <thead className="table-dark">
                  <tr>
                    <th>ID</th>
                    <th>Product Title</th>
                    <th>Product Title2</th>
                    <th>Product Price</th>
                    <th>Stock Info1</th>
                    <th>Stock Info2</th>
                    <th>Button Text</th>
                    <th>Card Img</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {showData.map((item, index) => {
                    console.log(item, 'this is hero item')
                    return (
                      <tr key={item._id || index}>
                        <td>{index + 1}</td>
                        <td>
                          <div style={{ maxWidth: '120px' }}>{item.product_title || 'N/A'}</div>
                        </td>
                        <td>
                          <div style={{ maxWidth: '120px' }}>{item.product_title2 || 'N/A'}</div>
                        </td>
                        <td>
                          <div style={{ maxWidth: '120px' }}>{item.product_price || 'N/A'}</div>
                        </td>
                        <td>
                          <div style={{ maxWidth: '120px' }}>{item.stock_info1 || 'N/A'}</div>
                        </td>
                        <td>
                          <div style={{ maxWidth: '100px' }}>{item.stock_info2 || 'N/A'}</div>
                        </td>
                        <td>
                          <div style={{ maxWidth: '100px' }}>{item.btn_text || 'N/A'}</div>
                        </td>
                        <td>
                          {item.img ? (
                            <img
                              src={`http://localhost:1000/uploads/${item.img}`}
                              alt="Hero"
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
                              onClick={() =>
                                navigate(`/theme/HOMEPAGE/MiniCards/MiniCardsEdit/${item._id}`)
                              }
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
      </div>
    </div>
  )
}

export default MiniCardsList
