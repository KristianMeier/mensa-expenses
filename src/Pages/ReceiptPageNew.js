import {
  Container,
  TextField,
  Button,
  Grid,
  MenuItem,
  Dialog,
  DialogTitle,
  Tooltip,
  IconButton,
  DialogContent,
  DialogContentText,
  DialogActions,
  Box,
  Typography,
} from '@mui/material'
import { useLanguageContext } from '../Context/LanguageContext'
import emailjs from 'emailjs-com'
import { useState } from 'react'
import InfoIcon from '@mui/icons-material/Info'
import CircularProgress from '@mui/material/CircularProgress'
import { ReceiptPageWrapper } from './ReceiptpageWrapper'

// Initialize emailjs
emailjs.init('user_8HEIx6CnEORghk_fMdGcv')

export const ReceiptPageNew = () => {
  const { TEXT } = useLanguageContext()

  // Initial data for testing or defaults
  const testData = {
    amount: '1',
    name: 'test test',
    email: 'kkm@mensa.dk',
    category: 'Hotel',
    description: 'test test test',
    date: '2222-01-01',
    file: null, // Added file to the form data
  }

  // State for form data and modals
  const [formData, setFormData] = useState(testData)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(false)
  const [infoDialogOpen, setInfoDialogOpen] = useState(false)
  const [showTheRest, setShowTheRest] = useState(false)

  // State for email submission dialog
  const [dialogMessage, setDialogMessage] = useState('')
  const [dialogTitle, setDialogTitle] = useState('')

  // Empty form data for reset
  const noData = {
    amount: '',
    name: '',
    email: '',
    category: '',
    description: '',
    date: '',
    file: null, // Ensure file is also reset
  }

  // Function to handle input changes for text fields
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  // Function to handle file input change
  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      // Check if a file is selected
      setFormData({ ...formData, file: e.target.files[0] })
    }
  }

  // Function to handle opening the info dialog
  const handleInfoDialogOpen = () => {
    setInfoDialogOpen(true)
  }

  // Function to handle closing the info dialog
  const handleInfoDialogClose = () => {
    setInfoDialogOpen(false)
  }

  // Function to prepare and send the email
  const handleRequestDemo = () => {
    // Placeholder for handling file, you may need a separate logic to handle file uploads
    // For example, uploading the file to a server or a cloud storage, then attaching its URL to the email

    const bookkeeperEmail = 'kristiankassoemeier@gmail.com'
    const templateParams = {
      ...formData,
      recipients: `${bookkeeperEmail}, ${formData.email}`,
      // You'll need to handle the file separately since emailjs can't send files directly
    }

    emailjs
      .send(
        'service_qeoz2v8',
        'template_jyhtxjp',
        templateParams,
        'vewCrKxqS5W_lq7BU'
      )
      .then(
        (response) => {
          console.log('Email successfully sent!', response)
          setDialogTitle(TEXT.after_submit_modal_title_succes)
          setDialogMessage(TEXT.after_submit_modal_info_succes)
        },
        (error) => {
          console.log('Failed to send email:', error)
          setDialogTitle(TEXT.after_submit_modal_title_fail)
          setDialogMessage(TEXT.after_submit_modal_info_fail)
        }
      )
  }

  // Function to reset form data to initial state
  const resetData = () => {
    setFormData(noData)
  }

  // Function to toggle the main modal
  const handleModal = () => {
    setIsModalOpen(!isModalOpen)
  }

  // Function to toggle the alert modal
  const handleAlertModal = () => {
    setIsAlertModalOpen(!isAlertModalOpen)
  }

  const isReceiptUploaded = formData.file !== null

  const handleSubmit = (e) => {
    e.preventDefault()
    const serviceID = 'service_qeoz2v8'
    const templateID = 'template_jyhtxjp'

    emailjs.sendForm(serviceID, templateID, e.target, 'vewCrKxqS5W_lq7BU').then(
      (response) => {
        console.log('Email successfully sent!', response)
        setDialogTitle(TEXT.after_submit_modal_title_succes)
        setDialogMessage(TEXT.after_submit_modal_info_succes)
      },
      (error) => {
        console.log('Failed to send email:', error)
        setDialogTitle(TEXT.after_submit_modal_title_fail)
        setDialogMessage(TEXT.after_submit_modal_info_fail)
      }
    )
    console.log(e.target.name.value)

    if (
      !e.target.name.value ||
      !e.target.email.value ||
      !e.target.date.value ||
      !e.target.amount.value ||
      !e.target.category.value ||
      !e.target.description.value ||
      !e.target.file
    ) {
      handleAlertModal()
      return
    }

    handleModal()
  }

  return (
    <ReceiptPageWrapper setShowTheRest={setShowTheRest}>
      {showTheRest && (
        <Container
          maxWidth="sm"
          sx={{ position: 'relative' }}>
          <Grid
            container
            spacing={3}>
            <form
              id="form"
              onSubmit={handleSubmit}>
              <Grid
                item
                xs={12}>
                <TextField
                  name="name"
                  required
                  fullWidth
                  label={TEXT.name}
                  value={formData.name}
                  onChange={handleChange}
                />
              </Grid>
              <Grid
                item
                xs={12}>
                <TextField
                  name="email"
                  required
                  fullWidth
                  label={TEXT.email}
                  value={formData.email}
                  onChange={handleChange}
                />
              </Grid>
              <Grid
                item
                xs={12}>
                <TextField
                  name="date"
                  required
                  fullWidth
                  label={TEXT.receipt_date}
                  type="date"
                  value={formData.date}
                  onChange={handleChange}
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
              </Grid>
              <Grid
                item
                xs={12}>
                <TextField
                  name="amount"
                  fullWidth
                  required
                  type="number"
                  label={TEXT.receipt_amount}
                  value={formData.amount}
                  onChange={handleChange}
                />
              </Grid>
              <Grid
                item
                xs={12}>
                <TextField
                  name="category"
                  select
                  fullWidth
                  required
                  label={TEXT.category}
                  value={formData.category}
                  onChange={handleChange}>
                  {TEXT.categories.map((item) => (
                    <MenuItem
                      key={item}
                      value={item}>
                      {item}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid
                item
                xs={12}>
                <TextField
                  name="description"
                  required
                  fullWidth
                  label={TEXT.commentary}
                  value={formData.description}
                  onChange={handleChange}
                />
              </Grid>
              {/* FileInput starts Here */}
              <Grid
                item
                xs={12}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Button
                    variant="outlined"
                    component="label">
                    Button
                    <input
                      type="file"
                      name="file"
                      id="file"
                      hidden
                      accept="image/*"
                      onChange={handleFileChange}
                    />
                  </Button>
                  {!isReceiptUploaded && (
                    <Typography
                      variant="subtitle1"
                      color="textSecondary">
                      No File
                    </Typography>
                  )}
                </Box>
              </Grid>

              {/* FileInput ends here */}
              <Grid
                item
                xs={12}>
                <Button
                  variant="contained"
                  color="primary"
                  type="submit"

                  // onClick={() => {
                  //   if (
                  //     !formData.name ||
                  //     !formData.email ||
                  //     !formData.date ||
                  //     !formData.amount ||
                  //     !formData.category ||
                  //     !formData.description ||
                  //     !formData.file
                  //   ) {
                  //     handleAlertModal()
                  //     return
                  //   }
                  //   handleRequestDemo()
                  //   handleModal()
                  // }}
                >
                  {TEXT.submit_expense}
                </Button>
                <Tooltip
                  title={TEXT.how_to_use}
                  sx={{ ml: 1 }}>
                  <IconButton
                    size={'medium'}
                    onClick={handleInfoDialogOpen}>
                    <InfoIcon />
                  </IconButton>
                </Tooltip>
              </Grid>
            </form>
          </Grid>
          <Dialog
            open={isAlertModalOpen}
            onClose={handleAlertModal}>
            <DialogTitle>{TEXT.fill_all_fields}</DialogTitle>
            <Button
              onClick={() => {
                handleAlertModal()
              }}>
              {TEXT.close}
            </Button>
          </Dialog>
          <Dialog
            open={isModalOpen}
            onClose={handleModal}>
            <DialogTitle>{dialogTitle}</DialogTitle>
            <DialogContent>
              {/* Conditional rendering to show spinner or message */}
              {dialogMessage === '' ? (
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <CircularProgress />
                </div>
              ) : (
                <DialogContentText>{dialogMessage}</DialogContentText>
              )}
            </DialogContent>
            <Button
              onClick={() => {
                handleModal()
                resetData()
              }}>
              {TEXT.close}
            </Button>
          </Dialog>
          <Dialog
            open={infoDialogOpen}
            onClose={handleInfoDialogClose}>
            <DialogTitle>{TEXT.registrer_modal_title}</DialogTitle>
            <DialogContent>
              {TEXT.registrer_modal_info.map((content, index) => (
                <DialogContentText key={index}>{content}</DialogContentText>
              ))}
            </DialogContent>
            <DialogActions>
              <Button onClick={handleInfoDialogClose}>{TEXT.close}</Button>
            </DialogActions>
          </Dialog>
        </Container>
      )}{' '}
    </ReceiptPageWrapper>
  )
}
