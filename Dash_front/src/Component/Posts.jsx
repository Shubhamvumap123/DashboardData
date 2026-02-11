import React, { useState, useEffect } from 'react'
import { DataGrid } from '@mui/x-data-grid'
import { ShowChart } from './ShowChart'
import { mockChartData } from '../mockData'

const columns = [
  { field: 'intensity', headerName: 'Intensity', flex: 1, minWidth: 100 },
  { field: 'likelihood', headerName: 'Likelihood', flex: 1, minWidth: 100 },
  { field: 'relevance', headerName: 'Relevance', flex: 1, minWidth: 100 },
  { field: 'end_year', headerName: 'Year', flex: 1, minWidth: 100 },
  { field: 'country', headerName: 'Country', flex: 1, minWidth: 150 },
  { field: 'topic', headerName: 'Topics', flex: 1, minWidth: 150 },
  { field: 'region', headerName: 'Region', flex: 1, minWidth: 150 },
  { field: 'city', headerName: 'City', flex: 1, minWidth: 150 },
]

const DataTable = () => {
  const [tableData, setTableData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:5000/chart")
        if (!response.ok) {
           throw new Error('Network response was not ok');
        }
        const data = await response.json()
        if (data && data.Chartmodule) {
             setTableData(data.Chartmodule)
        } else {
             setTableData(mockChartData)
        }
      } catch (err) {
        console.log("Fetch error, using mock data:", err)
        setError("Failed to fetch data from backend. Showing mock data.")
        setTableData(mockChartData)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <h1>Data Visualization Dashboard</h1>
      {error && <div style={{ color: 'orange', marginBottom: '1rem', padding: '10px', border: '1px solid orange' }}>{error}</div>}

      {loading ? (
          <div>Loading...</div>
      ) : (
          <>
            <div style={{ width: '100%', height: '400px', marginBottom: '2rem' }}>
                <ShowChart chartData={tableData}/>
            </div>

            <div style={{ height: 600, width: '100%' }}>
              <DataGrid
                rows={tableData}
                columns={columns}
                getRowId={(row) => row._id || Math.random()}
                pageSize={30}
                rowsPerPageOptions={[30]}
                checkboxSelection
                disableSelectionOnClick
              />
            </div>
          </>
      )}
    </div>
  )
}

export default DataTable
