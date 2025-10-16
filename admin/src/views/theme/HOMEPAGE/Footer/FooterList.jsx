import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const FooterList = () => {
  const [footerList, setFooterList] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const fetchFooterData = async () => {
    try {
      setLoading(true)
      const response = await axios.get('http://localhost:1000/footer')
      const data = Array.isArray(response.data) ? response.data : [response.data]
      setFooterList(data)
      setError(null)
    } catch (error) {
      console.error('Error fetching data:', error)
      setError('Failed to fetch data')
    } finally {
      setLoading(false)
    }
  }

  const deleteFooter = async (id) => {
    if (window.confirm('Are you sure you want to delete this Footer?')) {
      try {
        await axios.delete(`http://localhost:1000/footer/${id}`)
        alert('Footer deleted successfully')
        fetchFooterData()
      } catch (error) {
        console.error('Error deleting item:', error)
        alert('Failed to delete Footer')
      }
    }
  }

  useEffect(() => {
    fetchFooterData()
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
        <button className="btn btn-outline-danger ms-3" onClick={fetchFooterData}>
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="my-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Footer List</h1>
        <button
          className="btn btn-success"
          onClick={() => navigate('/theme/HOMEPAGE/Footer/Footer')}
        >
          Add New Footer
        </button>
      </div>

      {footerList.length === 0 ? (
        <div className="alert alert-info" role="alert">
          No data found. Please add some Footer first.
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Logo Image 1</th>
                <th>Logo Image 2</th>
                <th>Form Title</th>
                <th>Paragraph 1</th>
                <th>Paragraph 2</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {footerList.map((item, index) => (
                <tr key={item._id || index}>
                  <td>{index + 1}</td>
                  <td>
                    {item.logoImage1 ? (
                      <img
                        src={`http://localhost:1000/uploads/${item.logoImage1}`}
                        alt="Logo 1"
                        style={{ width: '80px', height: '60px', objectFit: 'cover' }}
                        className="rounded"
                      />
                    ) : (
                      'No Image'
                    )}
                  </td>
                  <td>
                    {item.logoImage2 ? (
                      <img
                        src={`http://localhost:1000/uploads/${item.logoImage2}`}
                        alt="Logo 2"
                        style={{ width: '80px', height: '60px', objectFit: 'cover' }}
                        className="rounded"
                      />
                    ) : (
                      'No Image'
                    )}
                  </td>
                  <td>{item.formTitle || 'N/A'}</td>
                  <td>{item.formPara1 || 'N/A'}</td>
                  <td>{item.formPara2 || 'N/A'}</td>
                  <td>
                    <div className="d-flex gap-2">
                      <i
                        className="fa-solid fa-pen-to-square text-primary"
                        style={{ cursor: 'pointer' }}
                        onClick={() => navigate(`/theme/HOMEPAGE/Footer/FooterEdit/${item._id}`)}
                        title="Edit"
                      ></i>
                      <i
                        className="fa-solid fa-trash text-danger"
                        style={{ cursor: 'pointer' }}
                        onClick={() => deleteFooter(item._id)}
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
  )
}

export default FooterList
