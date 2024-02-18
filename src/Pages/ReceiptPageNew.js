import {
  Container,
  TextField,
  Button,
  Grid,
  MenuItem,
  Dialog,
  DialogTitle,
  Typography,
  Box,
  Tooltip,
  IconButton,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material'
import { useLanguageContext } from '../Context/LanguageContext'
import emailjs from 'emailjs-com'
import { useState } from 'react'
import { CloudUpload } from '@mui/icons-material'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import { green } from '@mui/material/colors'
import InfoIcon from '@mui/icons-material/Info'
import CircularProgress from '@mui/material/CircularProgress'
import { ReceiptPageWrapper } from './ReceiptpageWrapper'

emailjs.init('user_8HEIx6CnEORghk_fMdGcv')

export const ReceiptPageNew = () => {
  const { TEXT } = useLanguageContext()

  const testData = {
    amount: '1',
    name: 'test test',
    email: 'kkm@mensa.dk',
    category: 'Hotel',
    description: 'test test test',
    receipt: 'test',
    date: '2222-01-01',
    placeholderReceipt: '',
  }

  const [formData, setFormData] = useState(testData)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(false)
  const [infoDialogOpen, setInfoDialogOpen] = useState(false)
  const [showTheRest, setShowTheRest] = useState(false)

  // Handle email dialog if failed/success
  const [dialogMessage, setDialogMessage] = useState('')
  const [dialogTitle, setDialogTitle] = useState('')

  const noData = {
    amount: '',
    name: '',
    email: '',
    category: '',
    description: '',
    receipt: null,
    date: '',
    placeholderReceipt: TEXT.no_file,
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleInfoDialogOpen = () => {
    setInfoDialogOpen(true)
  }

  const handleInfoDialogClose = () => {
    setInfoDialogOpen(false)
  }

  const handleReciptUpload = async (e) => {
    const file = e.target.files[0]
    const placeHolderFileName = file.name
    setFormData({
      ...formData,
      receipt: placeHolderFileName,
    })
  }

  const handleRequestDemo = () => {
    const bookkeeperEmail = 'kristiankassoemeier@gmail.com'
    const templateParams = {
      ...formData,
      recipients: `${bookkeeperEmail}, ${formData.email}`,
    }

    emailjs
      .send(
        'service_qeoz2v8',
        'template_jyhtxjp',
        templateParams,
        // The fourth parameter might not be need. It's an API token.
        // Above is the Service ID and Template ID. The User ID is initialised above the Componenter.
        //  These 3 account-and-template-identifies are sufficient.
        //  See this:https://chat.openai.com/share/53545e2c-c120-478c-9135-ab02a7adb8f8
        //  HOWEVER. Our app fails without it. So maybe the 3 in the "file send" is not enough.
        //  That means, a fourth parameter there is also needet.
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

  const resetData = () => {
    setFormData(noData)
  }

  const handleModal = () => {
    setIsModalOpen(!isModalOpen)
  }

  const handleAlertModal = () => {
    setIsAlertModalOpen(!isAlertModalOpen)
  }

  const isNoReceiptUploaded = formData.receipt === null

  return (
    <ReceiptPageWrapper setShowTheRest={setShowTheRest}>
      {showTheRest && (
        <Container
          maxWidth="sm"
          sx={{ position: 'relative' }}>
          <Grid
            container
            spacing={3}>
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
            <Grid
              item
              xs={12}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Button
                  variant="outlined"
                  component="label"
                  style={{
                    borderColor: formData.receipt ? green[500] : undefined,
                    color: formData.receipt ? green[500] : undefined,
                  }}>
                  {formData.receipt ? (
                    <CheckCircleIcon
                      style={{ color: green[500], marginRight: '10px' }}
                    />
                  ) : (
                    <CloudUpload style={{ marginRight: '10px' }} />
                  )}
                  {formData.receipt
                    ? TEXT.registrer_button_uploaded
                    : TEXT.registrer_button_not_uploaded}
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
            <Grid
              item
              xs={12}>
              <Button
                variant="contained"
                color="primary"
                type="submit"
                onClick={() => {
                  if (
                    !formData.name ||
                    !formData.email ||
                    !formData.date ||
                    !formData.amount ||
                    !formData.category ||
                    !formData.description ||
                    !formData.receipt
                  ) {
                    handleAlertModal()
                    return
                  }
                  handleRequestDemo()
                  handleModal()
                }}>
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
