import { Grid } from '@mui/material'

export const CustomGrid = ({ children }) => {
  return (
    <Grid
      mb={1.5}
      item
      xs={12}
      sx={{
        width: 330,
      }}>
      {children}
    </Grid>
  )
}
