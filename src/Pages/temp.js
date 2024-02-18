import React, { useState } from 'react'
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
import { CloudUpload as CloudUploadIcon } from '@mui/icons-material'
import { useLanguageContext } from '../Context/LanguageContext'

emailjs.init('user_8HEIx6CnEORghk_fMdGcv')

export const ReceiptPageNew = () => {
  const { TEXT } = useLanguageContext()

  const testData = {
    amount: '1',
    name: 'test test',
    email: 'kkm@mensa.dk',
    category: 'Hotel',
    description: 'test test test',
    date: '2222-01-01',
  }

  const [formData, setFormData] = useState(testData)
  const [file, setFile] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(false)
  const [infoDialogOpen, setInfoDialogOpen] = useState(false)
  const [dialogMessage, setDialogMessage] = useState('')
  const [dialogTitle, setDialogTitle] = useState('')

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleFileChange = (e) => {
    setFile(e.target.files[0])
  }

  const handleInfoDialogOpen = () => {
    setInfoDialogOpen(true)
  }

  const handleInfoDialogClose = () => {
    setInfoDialogOpen(false)
  }

  const handleRequestDemo = () => {
    if (
      !formData.name ||
      !formData.email ||
      !formData.date ||
      !formData.amount ||
      !formData.category ||
      !formData.description ||
      !file
    ) {
      setIsAlertModalOpen(true)
      return
    }

    const form = new FormData()
    for (const key in formData) {
      form.append(key, formData[key])
    }
    form.append('file', file)

    emailjs
      .sendForm(
        'service_qeoz2v8',
        'template_jyhtxjp',
        form,
        'vewCrKxqS5W_lq7BU'
      )
      .then(
        (response) => {
          console.log('Email successfully sent!', response)
          setDialogTitle(TEXT.after_submit_modal_title_succes)
          setDialogMessage(TEXT.after_submit_modal_info_succes)
          setIsModalOpen(true)
        },
        (error) => {
          console.log('Failed to send email:', error)
          setDialogTitle(TEXT.after_submit_modal_title_fail)
          setDialogMessage(TEXT.after_submit_modal_info_fail)
          setIsModalOpen(true)
        }
      )
  }

  const resetData = () => {
    setFormData(testData)
    setFile(null)
  }

  const handleModal = () => {
    setIsModalOpen(!isModalOpen)
  }

  const handleAlertModal = () => {
    setIsAlertModalOpen(!isAlertModalOpen)
  }

  return (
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
        {/* Form fields and file upload logic here */}

        <Grid
          item
          xs={12}>
          <Button
            variant="contained"
            color="primary"
            type="submit"
            onClick={handleRequestDemo}>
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
      </Grid>

      {/* Dialogs for alerts, information, and submission feedback */}
      {/* Keep the Alert Modal, Info Dialog, and Submission Feedback Dialog as before */}
    </Container>
  )
}
