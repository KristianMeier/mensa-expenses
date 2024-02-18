import React, { useState, useRef } from 'react'
import emailjs from 'emailjs-com'
import {
  Container,
  TextField,
  Button,
  Grid,
  MenuItem,
  Typography,
  Tooltip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  CircularProgress,
} from '@mui/material'
import InfoIcon from '@mui/icons-material/Info'

// Dummy function for language context - replace with your actual context hook
const useLanguageContext = () => ({
  TEXT: {
    receipt_title: 'Submit Receipt',
    name: 'Name',
    email: 'Email',
    receipt_date: 'Date',
    receipt_amount: 'Amount',
    category: 'Category',
    commentary: 'Description',
    submit_expense: 'Submit Expense',
    how_to_use: 'How to Use',
    fill_all_fields: 'Please fill all the fields',
    close: 'Close',
    after_submit_modal_title_succes: 'Success!',
    after_submit_modal_info_succes:
      'Your information has been successfully submitted.',
    after_submit_modal_title_fail: 'Failed!',
    after_submit_modal_info_fail:
      'There was an error submitting your information.',
    registrer_modal_title: 'Information',
    registrer_modal_info: ['This is a demo form for submitting expenses.'],
    categories: ['Travel', 'Food', 'Hotel', 'Other'],
  },
})

emailjs.init('user_8HEIx6CnEORghk_fMdGcv')

export const ReceiptPageNew = () => {
  const { TEXT } = useLanguageContext()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    amount: '',
    category: '',
    description: '',
  })
  const [file, setFile] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(false)
  const [dialogMessage, setDialogMessage] = useState('')
  const [dialogTitle, setDialogTitle] = useState('')
  const formRef = useRef(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prevData) => ({ ...prevData, [name]: value }))
  }

  const handleFileChange = (e) => {
    setFile(e.target.files[0])
  }

  const handleSubmit = (e) => {
    e.preventDefault() // Prevent the default form submission

    if (!file || Object.values(formData).some((val) => val === '')) {
      setIsAlertModalOpen(true)
      return
    }

    emailjs
      .sendForm(
        'service_qeoz2v8',
        'template_jyhtxjp',
        formRef.current,
        'vewCrKxqS5W_lq7BU'
      )
      .then(
        (response) => {
          console.log('SUCCESS!', response)
          setDialogTitle(TEXT.after_submit_modal_title_succes)
          setDialogMessage(TEXT.after_submit_modal_info_succes)
          setIsModalOpen(true)
          resetForm()
        },
        (error) => {
          console.log('FAILED...', error)
          setDialogTitle(TEXT.after_submit_modal_title_fail)
          setDialogMessage(TEXT.after_submit_modal_info_fail)
          setIsModalOpen(true)
        }
      )
  }

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      date: '',
      amount: '',
      category: '',
      description: '',
    })
    setFile(null)
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}>
      <Container
        maxWidth="sm"
        sx={{ position: 'relative' }}>
        <Typography
          component="h2"
          variant="h5"
          color="primary"
          gutterBottom
          sx={{ mb: 3 }}>
          {TEXT.receipt_title}
        </Typography>
        <Grid
          container
          spacing={3}>
          {/* Form Fields */}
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
              InputLabelProps={{ shrink: true }}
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
          <Grid
            item
            xs={12}>
            <TextField
              type="file"
              fullWidth
              onChange={handleFileChange}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid
            item
            xs={12}>
            <Button
              variant="contained"
              color="primary"
              type="submit">
              {TEXT.submit_expense}
            </Button>
          </Grid>
        </Grid>
      </Container>

      <Dialog
        open={isAlertModalOpen}
        onClose={() => setIsAlertModalOpen(false)}>
        <DialogTitle>{TEXT.fill_all_fields}</DialogTitle>
        <DialogActions>
          <Button onClick={() => setIsAlertModalOpen(false)}>
            {TEXT.close}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}>
        <DialogTitle>{dialogTitle}</DialogTitle>
        <DialogContent>
          <DialogContentText>{dialogMessage}</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsModalOpen(false)}>{TEXT.close}</Button>
        </DialogActions>
      </Dialog>
    </form>
  )
}
