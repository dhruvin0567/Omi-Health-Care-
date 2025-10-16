import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const ProductlineList = () => {
  const [showData, setShowData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  // Fetch data from API
  const fetchingData = async () => {
    try {
      setLoading(true)
      const response = await axios.get('http://localhost:1000/productline')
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
    if (window.confirm('Are you sure you want to delete this product line?')) {
      try {
        await axios.delete(`http://localhost:1000/productline/${id}`)
        alert('Product line deleted successfully')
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
          <h1>Product Line List</h1>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/theme/HOMEPAGE/Productline/Productline')}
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
                  <th>Title</th>
                  <th>Sub Title</th>
                  <th>Paragraph 1</th>
                  <th>Price</th>
                  <th>Paragraph 2</th>
                  <th>Price 2</th>
                  <th>Button Text</th>
                  <th>Product Image</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {showData.map((item, index) => {
                  console.log(item, 'this is productline item')
                  return (
                    <tr key={item._id || index}>
                      <td>{index + 1}</td>
                      <td>
                        <div style={{ maxWidth: '150px' }}>
                          {item.title
                            ? item.title.length > 50
                              ? `${item.title.substring(0, 50)}...`
                              : item.title
                            : 'N/A'}
                        </div>
                      </td>
                      <td>
                        <div style={{ maxWidth: '150px' }}>
                          {item.sub_title
                            ? item.sub_title.length > 50
                              ? `${item.sub_title.substring(0, 50)}...`
                              : item.sub_title
                            : 'N/A'}
                        </div>
                      </td>
                      <td>
                        <div style={{ maxWidth: '150px' }}>
                          {item.para1
                            ? item.para1.length > 50
                              ? `${item.para1.substring(0, 50)}...`
                              : item.para1
                            : 'N/A'}
                        </div>
                      </td>
                      <td>
                        <div style={{ maxWidth: '100px' }}>{item.price || 'N/A'}</div>
                      </td>
                      <td>
                        <div style={{ maxWidth: '150px' }}>
                          {item.para2
                            ? item.para2.length > 50
                              ? `${item.para2.substring(0, 50)}...`
                              : item.para2
                            : 'N/A'}
                        </div>
                      </td>
                      <td>
                        <div style={{ maxWidth: '100px' }}>{item.price2 || 'N/A'}</div>
                      </td>
                      <td>
                        <div style={{ maxWidth: '120px' }}>
                          {item.btn_text
                            ? item.btn_text.length > 30
                              ? `${item.btn_text.substring(0, 30)}...`
                              : item.btn_text
                            : 'N/A'}
                        </div>
                      </td>
                      <td>
                        {item.productline_img ? (
                          <img
                            src={`http://localhost:1000/uploads/${item.productline_img}`}
                            alt="Product Line"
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
                              navigate(`/theme/HOMEPAGE/Productline/ProductlineEdit/${item._id}`)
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

export default ProductlineList
