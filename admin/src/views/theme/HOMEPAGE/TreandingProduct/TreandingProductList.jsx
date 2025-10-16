import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const TreandingProductList = () => {
  const [showData, setShowData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  // Fetch data from API
  const fetchingData = async () => {
    try {
      setLoading(true)
      const response = await axios.get('http://localhost:1000/ourtreandingProduct')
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
    if (window.confirm('Are you sure you want to delete this Treanding Product?')) {
      try {
        await axios.delete(`http://localhost:1000/ourtreandingProduct/${id}`)
        alert('Treanding Product deleted successfully')
        fetchingData()
      } catch (error) {
        console.error('Error deleting item:', error)
        alert('Failed to delete Treanding Product')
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
      <div className="my-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1>Treanding Product List</h1>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/theme/HOMEPAGE/TreandingProduct/TreandingProduct')}
          >
            Add Treanding Product
          </button>
        </div>

        {showData.length === 0 ? (
          <div className="alert alert-info" role="alert">
            No data found. Please add some Treanding Product first.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-bordered">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Round Text</th>
                  <th>CardTitle</th>
                  <th>CardText</th>
                  <th>CardPrice</th>
                  <th>CardPriceTwo</th>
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
                  console.log(item, 'this is hero item')
                  return (
                    <tr key={item._id || index}>
                      <td>{index + 1}</td>
                      <td>
                        <div style={{ maxWidth: '120px' }}>{item.roundText || 'N/A'}</div>
                      </td>
                      <td>
                        <div style={{ maxWidth: '120px' }}>{item.cardTitle || 'N/A'}</div>
                      </td>
                      <td>
                        <div style={{ maxWidth: '120px' }}>{item.cardText || 'N/A'}</div>
                      </td>
                      <td>
                        <div style={{ maxWidth: '100px' }}>{item.cardPrice || 'N/A'}</div>
                      </td>
                      <td>
                        <div style={{ maxWidth: '100px' }}>{item.cardPricetwo || 'N/A'}</div>
                      </td>
                      <td>
                        <div style={{ maxWidth: '120px' }}>{item.Line1 || 'N/A'}</div>
                      </td>
                      <td>
                        <div style={{ maxWidth: '120px' }}>{item.Line2 || 'N/A'}</div>
                      </td>
                      <td>
                        <div style={{ maxWidth: '120px' }}>{item.buttonText || 'N/A'}</div>
                      </td>
                      <td>
                        <div style={{ maxWidth: '120px' }}>{item.Text1 || 'N/A'}</div>
                      </td>
                      <td>
                        <div style={{ maxWidth: '120px' }}>{item.Text2 || 'N/A'}</div>
                      </td>
                      <td>
                        {item.img ? (
                          <img
                            src={`http://localhost:1000/uploads/${item.img}`}
                            alt="Image"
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
                              navigate(
                                `/theme/HOMEPAGE/TreandingProduct/TreandingProductEdit/${item._id}`,
                              )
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
  )
}

export default TreandingProductList
