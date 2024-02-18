import React, { useState } from 'react'
import emailjs from 'emailjs-com'
import {
  Container,
  TextField,
  Button,
  Grid,
  Box,
  Dialog,
  DialogContent,
  DialogContentText,
  DialogActions,
  CircularProgress,
  Typography,
} from '@mui/material'
import {
  CloudUpload as CloudUploadIcon,
  CheckCircle as CheckCircleIcon,
} from '@mui/icons-material'
import { green } from '@mui/material/colors'
import { useLanguageContext } from '../Context/LanguageContext'
import imageCompression from 'browser-image-compression'

export const ReceiptPageWrapper = ({ children, setShowTheRest }) => {
  const { TEXT } = useLanguageContext()
  const [sending, setSending] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalContent, setModalContent] = useState('')
  const [hideFileForm, setHideFileForm] = useState(false)
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setShowTheRest(true)
    setSending(true)
    setIsModalOpen(true)
    setModalContent('Sending...')
    setHideFileForm(true)

    emailjs.init('vewCrKxqS5W_lq7BU')
    const serviceID = 'default_service'
    const templateID = 'template_qzmp2l9'

    emailjs.sendForm(serviceID, templateID, e.target).then(
      () => {
        setModalContent('Email sent successfully!')
        setSending(false)
      },
      (err) => {
        setModalContent(`Failed to send email: ${JSON.stringify(err)}`)
        setSending(false)
      }
    )
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  const showFileForm = hideFileForm === false

  const [compressedImage, setCompressedImage] = useState(null)

  const handleImageUpload = async (event) => {
    const file = event.target.files[0] // Get the uploaded file
    const options = {
      maxSizeMB: 0.45, // Set the maximum size
      maxWidthOrHeight: 1920, // Optional, to resize the image if it's too large
      useWebWorker: true, // Use a web worker for better performance
    }
    const compressedFile = await imageCompression(file, options) // Compress the image
    setCompressedImage(compressedFile)
  }

  return (
    <>
      <Container maxWidth="sm">
        <Typography
          component="h2"
          variant="h5"
          color="primary"
          gutterBottom
          sx={{ mb: 3 }}>
          {TEXT.receipt_title}
        </Typography>
        {showFileForm && (
          <form
            id="form"
            onSubmit={handleSubmit}>
            <Grid
              container
              spacing={1}>
              <Grid
                item
                xs={12}>
                <TextField
                  name="email"
                  required
                  fullWidth
                  label="Email"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Grid>
              <Grid
                item
                xs={12}>
                <TextField
                  fullWidth
                  type="file"
                  InputLabelProps={{ shrink: true }}
                  InputProps={{
                    endAdornment: sending ? (
                      <CheckCircleIcon style={{ color: green[500] }} />
                    ) : (
                      <CloudUploadIcon />
                    ),
                  }}
                  name="file"
                  id="file"
                  inputProps={{
                    accept: 'image/jpeg, image/png, image/gif', // Specify accepted file types here
                  }}
                />
              </Grid>
              <Grid
                item
                xs={12}>
                <Box
                  textAlign="center"
                  mt={1}
                  mb={1}>
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    disabled={sending}
                    startIcon={sending ? <CircularProgress size={24} /> : null}>
                    {sending ? 'Sending...' : 'Submit'}
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </form>
        )}
        <Dialog
          open={isModalOpen}
          onClose={handleCloseModal}>
          <DialogContent>
            <DialogContentText>{modalContent}</DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseModal}>Close</Button>
          </DialogActions>
        </Dialog>
      </Container>
      {children}
    </>
  )
}
