import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useGetProductsQuery, useDeleteProductMutation } from '../../redux/api/productsApi'
import { confirmAlert } from 'react-confirm-alert'
import 'react-confirm-alert/src/react-confirm-alert.css'

// Chart.js importları
import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const ProductList = () => {
  const navigate = useNavigate()
  const { data, isLoading, isError } = useGetProductsQuery()
  const [deleteProduct] = useDeleteProductMutation()

  const handleDelete = (id) => {
    confirmAlert({
      title: 'Silmək istədiyinizdən əminsiniz?',
      message: 'Bu əməliyyat geri alınmaz.',
      buttons: [
        {
          label: 'Bəli',
          onClick: async () => {
            try {
              await deleteProduct(id).unwrap()
              alert('Məhsul silindi')
            } catch {
              alert('Xəta baş verdi')
            }
          },
        },
        { label: 'Xeyr' },
      ],
    })
  }

  if (isLoading) return <p>Yüklənir...</p>
  if (isError) return <p className="text-red-500">Xəta baş verdi!</p>

  // Chart üçün data
  const chartData = {
    labels: data.products.map((prod) => prod.name),
    datasets: [
      {
        label: 'Məhsul sayı',
        data: data.products.map((prod) => prod.stock || 0),
        backgroundColor: 'rgba(139, 69, 19, 0.7)', // qəhvə tonu
        borderColor: 'rgba(92, 51, 23, 1)',
        borderWidth: 1,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Məhsulların Stoku üzrə Statistik' },
    },
    maintainAspectRatio: false,
  }

  return (
    <div className="p-6">
      {/* Statistika qrafiki */}
      <div className="bg-white p-4 shadow rounded mb-6">
        <h2 className="text-xl font-semibold mb-4">Statistika</h2>
        <div className="h-64 sm:h-80 md:h-96">
          <Bar data={chartData} options={chartOptions} />
        </div>
      </div>

      {/* Məhsul siyahısı */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Məhsul Siyahısı</h2>
 <button
  onClick={() => navigate('new')}
  className="text-white px-4 py-2 rounded transition-colors duration-300 bg-[rgba(101,44,0,0.8)] hover:bg-[rgba(160,82,45,0.7)]"
>
  Yeni Məhsul
</button>
      </div>

      <div className="space-y-4">
        {data.products.map((prod) => (
          <div
            key={prod._id}
            className="flex flex-col sm:flex-row sm:items-center justify-between border p-4 rounded gap-4 sm:gap-0"
          >
            <div className="flex items-center gap-4">
              <img
                src={prod.images[0]?.url}
                alt={prod.name}
                className="w-16 h-16 object-cover rounded"
              />
              <p className="font-medium">{prod.name}</p>
            </div>
            <div className="flex gap-2">
            <button
  onClick={() => navigate(`edit/${prod._id}`)}
  className="text-white px-4 py-1 rounded transition-colors duration-300 bg-[rgba(101,44,0,0.8)] hover:bg-[rgba(160,82,45,0.7)]"
>
  Redaktə et
</button>
              <button
                onClick={() => handleDelete(prod._id)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded"
              >
                Sil
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductList
  

