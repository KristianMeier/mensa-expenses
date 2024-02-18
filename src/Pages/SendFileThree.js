import React, { useState } from 'react'
import emailjs from 'emailjs-com'
import {
  Container,
  TextField,
  Button,
  Grid,
  Typography,
  Box,
  Dialog,
  DialogContent,
  DialogContentText,
  DialogActions,
  CircularProgress,
} from '@mui/material'
import {
  CloudUpload as CloudUploadIcon,
  CheckCircle as CheckCircleIcon,
} from '@mui/icons-material'
import { green } from '@mui/material/colors'

export const SendFileThree = () => {
  const [sending, setSending] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalContent, setModalContent] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setSending(true)
    setIsModalOpen(true)
    setModalContent('Sending...')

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

  return (
    <Container maxWidth="sm">
      <Typography
        variant="h6"
        gutterBottom>
        Send Email
      </Typography>
      <form
        id="form"
        onSubmit={handleSubmit}>
        <Grid
          container
          spacing={3}>
          <Grid
            item
            xs={12}>
            <TextField
              variant="outlined"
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
            />
          </Grid>
          <Grid
            item
            xs={12}>
            <Box
              textAlign="center"
              mt={2}>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={sending}
                startIcon={sending ? <CircularProgress size={24} /> : null}>
                {sending ? 'Sending...' : 'Send Email'}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </form>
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
  )
}
