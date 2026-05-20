import { useEffect, useState } from 'react'
import {
  useParams,
  useNavigate,
} from 'react-router-dom'

import axios from 'axios'

function DetailPage({ saved, dispatch }) {
  const { barcode } = useParams()

  const navigate = useNavigate()

  const [product, setProduct] =
    useState(null)

  const [loading, setLoading] =
    useState(true)

  const [error, setError] =
    useState(null)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`
        )

        setProduct(response.data.product)
      } catch (err) {
        setError('Could not load product.')
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [barcode])

  const isSaved = saved.some(
    item => item.code === barcode
  )

  const handleSave = () => {
    if (isSaved) {
      dispatch({
        type: 'REMOVE',
        code: barcode,
      })
    } else {
      dispatch({
        type: 'ADD',
        product,
      })
    }
  }

  if (loading) return <p>Loading...</p>

  if (error) return <p>{error}</p>

  return (
    <div className="detail-page">
      <button onClick={() => navigate(-1)}>
        ← Back
      </button>

      <h2>{product.product_name}</h2>

      <img
        src={product.image_small_url}
        alt={product.product_name}
      />

      <p>{product.brands}</p>

      <h3>Nutrition</h3>

      <p>
        Calories:
        {
          product.nutriments[
            'energy-kcal_100g'
          ]
        }
      </p>

      <p>
        Fat:
        {product.nutriments.fat_100g}
      </p>

      <p>
        Proteins:
        {product.nutriments.proteins_100g}
      </p>

      <button onClick={handleSave}>
        {isSaved
          ? 'Remove from Saved'
          : 'Save to My List'}
      </button>
    </div>
  )
}

export default DetailPage