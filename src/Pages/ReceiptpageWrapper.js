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
  Typography,
} from '@mui/material'
import { useLanguageContext } from '../Context/LanguageContext'
import { CloudUpload } from '@mui/icons-material'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import { green } from '@mui/material/colors'

export const ReceiptPageWrapper = ({ children, setShowTheRest }) => {
  const { TEXT } = useLanguageContext()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalContent, setModalContent] = useState('')
  const [hideFileForm, setHideFileForm] = useState(false)
  const [fileChosen, setFileChosen] = useState(false)

  const handleReceiptUpload = () => {
    setFileChosen(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const fileInput = e.target.elements.file
    if (fileInput.files[0].size > 10 * 1024 * 1024) {
      setIsModalOpen(true)
      setModalContent(TEXT.fileinput_toobig)
      return
    }

    setShowTheRest(true)
    setIsModalOpen(true)
    setModalContent(TEXT.fileinput_sending)
    setHideFileForm(true)

    emailjs.init('vewCrKxqS5W_lq7BU')
    const serviceID = 'default_service'
    const templateID = 'template_qzmp2l9'

    emailjs.sendForm(serviceID, templateID, e.target).then(
      () => {
        setModalContent(TEXT.fileinput_send)
      },
      (err) => {
        setModalContent(TEXT.fileinput_error)
        console.log(err)
      }
    )
    console.log(e.target)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  const showFileForm = hideFileForm === false

  const isNoReceiptUploaded = fileChosen === false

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
                />
              </Grid>
              <Grid
                item
                xs={12}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Button
                    variant="outlined"
                    component="label"
                    style={{
                      borderColor: !isNoReceiptUploaded
                        ? green[500]
                        : undefined,
                      color: !isNoReceiptUploaded ? green[500] : undefined,
                    }}>
                    {!isNoReceiptUploaded ? (
                      <CheckCircleIcon
                        style={{ color: green[500], marginRight: '10px' }}
                      />
                    ) : (
                      <CloudUpload style={{ marginRight: '10px' }} />
                    )}

                    {isNoReceiptUploaded
                      ? TEXT.registrer_button_not_uploaded
                      : TEXT.registrer_button_uploaded}
                    <input
                      fullWidth
                      type="file"
                      name="file"
                      id="file"
                      hidden
                      accept="image/*"
                      // dd this line to remove the underline
                      onChange={handleReceiptUpload}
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
              <Grid
                item
                xs={12}>
                {!isNoReceiptUploaded && (
                  <Box
                    textAlign="left"
                    mt={1}
                    mb={1}>
                    <Button
                      type="submit"
                      variant="contained"
                      color="primary">
                      {TEXT.submit_expense}
                    </Button>
                  </Box>
                )}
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
            <Button onClick={handleCloseModal}>{TEXT.close}</Button>
          </DialogActions>
        </Dialog>
      </Container>
      {children}
    </>
  )
}
