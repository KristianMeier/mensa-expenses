import { Container, Button, Grid, Typography, Box } from '@mui/material'
import { green } from '@mui/material/colors'

export const ReceiptPageNew = () => {
  const handleReciptUpload = async (e) => {
    const file = e.target.files[0]
    const placeHolderFileName = file.name
    setFormData({
      ...formData,
      receipt: placeHolderFileName,
    })
  }

  const isNoReceiptUploaded = fileInput.files === null

  return (
    <Container
      maxWidth="sm"
      sx={{ position: 'relative' }}>
      <Grid
        container
        spacing={3}>
        <Grid
          item
          xs={12}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Button
              variant="outlined"
              component="label"
              style={{
                borderColor: !isNoReceiptUploaded ? green[500] : undefined,
                color: !isNoReceiptUploaded ? green[500] : undefined,
              }}>
              {!isNoReceiptUploaded ? (
                <CheckCircleIcon
                  style={{ color: green[500], marginRight: '10px' }}
                />
              ) : (
                <CloudUpload style={{ marginRight: '10px' }} />
              )}

              {!isNoReceiptUploaded
                ? TEXT.registrer_button_not_uploaded
                : TEXT.registrer_button_uploaded}
              <input
                name="receipt"
                type="file"
                hidden
                accept="image/*"
                onChange={handleReciptUpload}
              />
            </Button>
            {isNoReceiptUploaded && (
              <Typography
                variant="subtitle1"
                color="textSecondary"
                sx={{
                  fontStyle: 'italic',
                  color: 'secondary',
                  paddingLeft: 1.5,
                }}>
                {TEXT.no_file}
              </Typography>
            )}
          </Box>
        </Grid>
      </Grid>
    </Container>
  )
}
