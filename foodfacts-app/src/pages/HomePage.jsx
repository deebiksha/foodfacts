import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'

import SearchBar from '../components/SearchBar'

function HomePage() {
  const searchFood = (query) => {
    console.log(query)
  }

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Search Nutrition Info
      </Typography>

      <SearchBar onSearch={searchFood} />
    </Container>
  )
}

export default HomePage