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
import { CloudUpload } from '@mui/icons-material'
import { green } from '@mui/material/colors'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import { CustomGrid } from '../Components/CustomGrid'

export const ReceiptPageNew = () => {
  const { TEXT } = useLanguageContext()

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(false)
  const [infoDialogOpen, setInfoDialogOpen] = useState(false)
  const [dialogMessage, setDialogMessage] = useState('')
  const [dialogTitle, setDialogTitle] = useState('')
  const [isFileChosen, setIsFileChosen] = useState(false)

  const [modalContent, setModalContent] = useState('')

  const handleInfoDialogOpen = () => {
    setInfoDialogOpen(true)
  }

  const handleInfoDialogClose = () => {
    setInfoDialogOpen(false)
  }

  const handleReceiptUpload = () => {
    setIsFileChosen(true)
  }

  const handleModal = () => {
    setIsModalOpen(!isModalOpen)
  }

  const handleAlertModal = () => {
    setIsAlertModalOpen(!isAlertModalOpen)
  }
  const userdId = 'user_8HEIx6CnEORghk_fMdGcv'
  const serviceId = 'service_qeoz2v8'
  const templateId = 'template_jyhtxjp'
  const publicKey = 'vewCrKxqS5W_lq7BU'

  emailjs.init(userdId)

  const handleSubmit = (e) => {
    e.preventDefault()

    // const fileInput = e.target.elements.file
    // if (fileInput.files[0].size > 10 * 1024 * 1024) {
    //   setIsModalOpen(true)
    //   setModalContent(TEXT.fileinput_toobig)
    //   return
    // }

    emailjs.sendForm(serviceId, templateId, e.target, publicKey).then(
      (response) => {
        console.log('Email successfully sent!', response)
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
        setDialogTitle(
          TEXT.after_submit_modal_title_succes,
          e.target.file.value
        )
        setDialogMessage(TEXT.after_submit_modal_info_succes)
      },
      (error) => {
        console.log('Failed to send email:', error)
        setDialogTitle(TEXT.after_submit_modal_title_fail)
        setDialogMessage(TEXT.after_submit_modal_info_fail)
      }
    )
    console.log(e.target.name.value)

    // if (
    //   !e.target.name.value ||
    //   !e.target.email.value ||
    //   !e.target.date.value ||
    //   !e.target.amount.value ||
    //   !e.target.category.value ||
    //   !e.target.description.value ||
    //   !e.target.file
    // ) {
    //   handleAlertModal()
    //   return
    // }

    handleModal()
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  return (
    <Container
      maxWidth="sm"
      // sx={{ minWidth: '300px' }}
      sx={{ minWidth: '330px' }}>
      <Grid
        container
        mt={0}
        sx={{
          alignItems: 'center',
          justifyContent: 'center',
          display: 'flex',
          flexDirection: 'column',
          minWidth: '300px',
        }}>
        <form
          sx={{ minWidth: '300px' }}
          id="form"
          onSubmit={handleSubmit}>
          <CustomGrid>
            <TextField
              name="name"
              required
              fullWidth
              label={TEXT.name}
            />
          </CustomGrid>
          <CustomGrid>
            <TextField
              name="email"
              required
              fullWidth
              label={TEXT.email}
            />
          </CustomGrid>
          <CustomGrid>
            <TextField
              name="date"
              required
              fullWidth
              label={TEXT.receipt_date}
              type="date"
              InputLabelProps={{ shrink: true }}
            />
          </CustomGrid>
          <CustomGrid>
            <TextField
              name="amount"
              fullWidth
              required
              type="number"
              label={TEXT.receipt_amount}
            />
          </CustomGrid>
          <CustomGrid>
            <TextField
              name="category"
              select
              fullWidth
              required
              label={TEXT.category}>
              {TEXT.categories.map((item) => (
                <MenuItem
                  key={item}
                  value={item}>
                  {item}
                </MenuItem>
              ))}
            </TextField>
          </CustomGrid>
          <CustomGrid>
            <TextField
              name="description"
              required
              fullWidth
              label={TEXT.commentary}
              multiline
              rows={3}
            />
          </CustomGrid>
          <CustomGrid>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Button
                variant="outlined"
                component="label"
                fullWidth
                style={{
                  borderColor: isFileChosen ? green[500] : undefined,
                  color: isFileChosen ? green[500] : undefined,
                }}>
                {isFileChosen ? (
                  <CheckCircleIcon
                    style={{ color: green[500], marginRight: '10px' }}
                  />
                ) : (
                  <CloudUpload style={{ marginRight: '10px' }} />
                )}

                {!isFileChosen
                  ? TEXT.registrer_button_not_uploaded
                  : TEXT.registrer_button_uploaded}
                <input
                  type="file"
                  name="file"
                  id="file"
                  hidden
                  accept="image/*"
                  onChange={handleReceiptUpload}
                />
              </Button>
            </Box>
          </CustomGrid>
          <CustomGrid>
            <Button
              variant="contained"
              color="primary"
              type="submit">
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
          </CustomGrid>
        </form>
      </Grid>
      {/* 
        Alert Modal Start
      */}
      <Dialog
        open={isAlertModalOpen}
        onClose={handleAlertModal}>
        <DialogTitle>{TEXT.fill_all_fields}</DialogTitle>
        <Button onClick={handleAlertModal}>{TEXT.close}</Button>
      </Dialog>
      {/*
        Alert Modal End
      */}
      {/* 
        After Submit Modal Start
      */}
      <Dialog
        open={isModalOpen}
        onClose={handleModal}>
        <DialogTitle>{dialogTitle}</DialogTitle>
        <DialogContent>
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
        <Button onClick={handleModal}>{TEXT.close}</Button>
      </Dialog>
      {/* 
        After Submit Modal End
      */}

      {/* 
        Info Modal Start
       */}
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
      {/*
        Info Modal End 
       */}
      {/* 
        Image Too Big Modal Start
      */}
      {/* <Dialog
        open={isModalOpen}
        onClose={handleCloseModal}>
        <DialogContent>
          <DialogContentText>{modalContent}</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseModal}>{TEXT.close}</Button>
        </DialogActions>
      </Dialog> */}
      {/* 
        Image Too Big Modal End
      */}
    </Container>
  )
}
