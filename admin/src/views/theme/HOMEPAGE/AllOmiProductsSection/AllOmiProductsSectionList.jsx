import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const AllOmiProductsSectionList = () => {
  const [showData, setShowData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  // Fetch data from API
  const fetchingData = async () => {
    try {
      setLoading(true)
      const response = await axios.get('http://localhost:1000/omiProducts')
      setShowData(response.data)
      setError(null)
    } catch (error) {
      console.log(error)
      setError('Failed to fetch data')
    } finally {
      setLoading(false)
    }
  }

  // Delete function with confirmation
  const deleteData = async (id) => {
    if (window.confirm('Are you sure you want to delete this Omi Products section?')) {
      try {
        await axios.delete(`http://localhost:1000/omiProducts/${id}`)
        alert('Omi Products section deleted successfully')
        fetchingData()
      } catch (error) {
        console.error('Error deleting item:', error)
        alert('Failed to delete Omi Products section')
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
      <div className="my-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1>Omi Productss Section List</h1>
          <button
            className="btn btn-success"
            onClick={() => navigate('/theme/HOMEPAGE/AllOmiProductsSection/AllOmiProductsSection')}
          >
            Add New About Section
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
                  <th>ProductBadge</th>
                  <th>ProductTitle1</th>
                  <th>ProductTitle2</th>
                  <th>Price</th>
                  <th>ShippingInfo1</th>
                  <th>ShippingInfo2</th>
                  <th>ButtonText</th>
                  <th>ProductImg</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {showData.map((item, index) => {
                  console.log(item, 'this is item')
                  return (
                    <tr key={item.id || index}>
                      <td>{index + 1}</td>
                      <td>{item.productBadge || 'N/A'}</td>
                      <td>{item.productTitle1 || 'N/A'}</td>
                      <td>{item.productTitle2 || 'N/A'}</td>
                      <td>{item.price || 'N/A'}</td>
                      <td>{item.shippingInfo1 || 'N/A'}</td>
                      <td>{item.shippingInfo2 || 'N/A'}</td>
                      <td>{item.btntext || 'N/A'}</td>
                      <td>
                        {item.productImg ? (
                          <img
                            src={`http://localhost:1000/uploads/${item.productImg}`}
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
                            onClick={() =>
                              navigate(
                                `/theme/HOMEPAGE/AllOmiProductsSection/AllOmiProductsSectionEdit/${item._id}`,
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

export default AllOmiProductsSectionList
