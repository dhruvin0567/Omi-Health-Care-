import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const HeroSectionList = () => {
  const [showData, setShowData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  // Fetch data from API
  const fetchingData = async () => {
    try {
      setLoading(true)
      const response = await axios.get('http://localhost:1000/hero')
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
        await axios.delete(`http://localhost:1000/hero/${id}`)
        alert('Hero section deleted successfully')
        fetchingData()
      } catch (error) {
        console.error('Error deleting item:', error)
        alert('Failed to delete hero section')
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
          <h1>Hero Section List</h1>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/theme/HOMEPAGE/HeroSections/HeroSections')}
          >
            Add Hero Section
          </button>
        </div>

        {showData.length === 0 ? (
          <div className="alert alert-info" role="alert">
            No data found. Please add some hero sections first.
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-bordered">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Rating Text</th>
                  <th>Hero Text1</th>
                  <th>Hero Text2</th>
                  <th>Hero Text3</th>
                  <th>Hero Para1</th>
                  <th>Hero Para2</th>
                  <th>Price Info</th>
                  <th>Button Text</th>
                  <th>Text</th>
                  <th>Hero Image</th>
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
                        <div style={{ maxWidth: '150px' }}>
                          {item.rating_text
                            ? item.rating_text.length > 50
                              ? `${item.rating_text.substring(0, 50)}...`
                              : item.rating_text
                            : 'N/A'}
                        </div>
                      </td>
                      <td>
                        <div style={{ maxWidth: '120px' }}>{item.hero_text1 || 'N/A'}</div>
                      </td>
                      <td>
                        <div style={{ maxWidth: '120px' }}>{item.hero_text2 || 'N/A'}</div>
                      </td>
                      <td>
                        <div style={{ maxWidth: '120px' }}>{item.hero_text3 || 'N/A'}</div>
                      </td>
                      <td>
                        <div style={{ maxWidth: '150px' }}>
                          {item.hero_para1
                            ? item.hero_para1.length > 50
                              ? `${item.hero_para1.substring(0, 50)}...`
                              : item.hero_para1
                            : 'N/A'}
                        </div>
                      </td>
                      <td>
                        <div style={{ maxWidth: '150px' }}>
                          {item.hero_para2
                            ? item.hero_para2.length > 50
                              ? `${item.hero_para2.substring(0, 50)}...`
                              : item.hero_para2
                            : 'N/A'}
                        </div>
                      </td>
                      <td>
                        <div style={{ maxWidth: '100px' }}>{item.price_info || 'N/A'}</div>
                      </td>
                      <td>
                        <div style={{ maxWidth: '100px' }}>{item.btn_text || 'N/A'}</div>
                      </td>
                      <td>
                        <div style={{ maxWidth: '120px' }}>{item.text || 'N/A'}</div>
                      </td>
                      <td>
                        {item.hero_img ? (
                          <img
                            src={`http://localhost:1000/uploads/${item.hero_img}`}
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
                              navigate(`/theme/HOMEPAGE/HeroSections/HeroEdit/${item._id}`)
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

export default HeroSectionList
