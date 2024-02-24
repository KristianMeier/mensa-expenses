import { Grid } from '@mui/material'

export const CustomGrid = ({ children }) => {
  return (
    <Grid
      mb={2}
      item
      xs={12}>
      {children}
    </Grid>
  )
}
