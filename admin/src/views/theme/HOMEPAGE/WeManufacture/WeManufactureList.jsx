import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const WeManufactureList = () => {
  const [showData, setShowData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  // Fetch data from API
  const fetchingData = async () => {
    try {
      setLoading(true)
      const response = await axios.get('http://localhost:1000/manufacture')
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
    if (window.confirm('Are you sure you want to delete this about section?')) {
      try {
        await axios.delete(`http://localhost:1000/manufacture/${id}`)
        alert('Manufacture Section deleted successfully')
        fetchingData()
      } catch (error) {
        console.error('Error deleting item:', error)
        alert('Failed to delete about section')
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
          <h1>About Section List</h1>
          <button
            className="btn btn-success"
            onClick={() => navigate('/theme/HOMEPAGE/WeManufacture/WeManufacture')}
          >
            Add New Menufacture Section
          </button>
        </div>

        {showData.length === 0 ? (
          <div className="alert alert-info" role="alert">
            No Manufacture Section found. Please add a new section.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-bordered table-striped">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>HeadingTitle</th>
                  <th>CardImage</th>
                  <th>CardText</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {showData.map((item, index) => {
                  console.log(item, 'this is item')
                  return (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{item.headingTitle}</td>
                      <td>
                        {item.cardImg ? (
                          <img
                            src={`http://localhost:1000/uploads/${item.cardImg}`}
                            alt="About"
                            style={{ width: '80px', height: '60px', objectFit: 'cover' }}
                            className="rounded"
                          />
                        ) : (
                          'No Image'
                        )}
                      </td>
                      <td>{item.cardText}</td>
                      <td>
                        <div className="d-flex gap-2">
                          <i
                            className="fa-solid fa-pen-to-square text-primary cursor-pointer"
                            style={{ cursor: 'pointer' }}
                            onClick={() =>
                              navigate(
                                `/theme/HOMEPAGE/WeManufacture/WeManufactureEdit/${item._id}`,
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

export default WeManufactureList
