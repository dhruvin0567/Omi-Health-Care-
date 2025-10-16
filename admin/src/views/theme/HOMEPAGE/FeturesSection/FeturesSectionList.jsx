import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const FetureSectionList = () => {
  const [showData, setShowData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  // Fetch data from API
  const fetchingData = async () => {
    try {
      setLoading(true)
      const response = await axios.get('http://localhost:1000/features')
      setShowData(response.data)
      setError(null)
    } catch (error) {
      console.log('Error fetching data:', error)
      setError('Failed to fetch data')
    } finally {
      setLoading(false)
    }
  }

  // Delete function with confirmation
  const deleteData = async (id) => {
    if (window.confirm('Are you sure you want to delete this product line?')) {
      try {
        await axios.delete(`http://localhost:1000/features/${id}`)
        alert('Fetures deleted successfully')
        fetchingData()
      } catch (error) {
        console.error('Error deleting item:', error)
        alert('Failed to delete product line')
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
          <h1>Fetures List</h1>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/theme/HOMEPAGE/FeturesSection/FeturesSection')}
          >
            Add Product Line
          </button>
        </div>

        {showData.length === 0 ? (
          <div className="alert alert-info" role="alert">
            No data found. Please add some product lines first.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-bordered">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Icon</th>
                  <th>Title</th>
                  <th>Description</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {showData.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>{item.icon}</td>
                    <td>{item.title}</td>
                    <td>{item.subtitle}</td>
                    <td>
                      <div className="d-flex gap-2">
                        <i
                          className="fa-solid fa-pen-to-square text-primary cursor-pointer"
                          style={{ cursor: 'pointer' }}
                          onClick={() =>
                            navigate(
                              `/theme/HOMEPAGE/FeturesSection/FeturesSectionEdit/${item._id}`,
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
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default FetureSectionList
