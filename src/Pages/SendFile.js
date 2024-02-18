import React, { useState } from 'react'
import emailjs from 'emailjs-com'
import { Button, Typography, Box } from '@mui/material'

export const SendFile = () => {
  const userID = 'vewCrKxqS5W_lq7BU'

  const serviceID = 'default_service'
  const templateID = 'template_qzmp2l9'

  emailjs.init(userID)
  const [fileUploaded, setFileUploaded] = useState(false)

  const formSubmit = (event) => {
    event.preventDefault() // Prevent the default form submission
    emailjs
      .sendForm(serviceID, templateID, event.target)
      .then(() => {
        // Optionally reset the file uploaded state here if you want the button to revert to its original color
        // setFileUploaded(false);
      })
      .catch((error) => {
        console.error('Failed to send:', error)
      })
  }

  const handleFileChange = (event) => {
    if (event.target.files.length > 0) {
      setFileUploaded(true)
    } else {
      setFileUploaded(false)
    }
  }

  return (
    <Box
      component="form"
      encType="multipart/form-data"
      method="post"
      onSubmit={formSubmit}
      noValidate
      autoComplete="off"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        '& .MuiTextField-root': { m: 1, width: '25ch' },
      }}>
      <Typography variant="h6">Attach file:</Typography>
      <Button
        variant="contained"
        component="label"
        sx={{ mt: 2, backgroundColor: fileUploaded ? 'green' : undefined }}>
        Upload File
        <input
          type="file"
          name="my_file"
          hidden
          onChange={handleFileChange}
        />
      </Button>
      <Button
        type="submit"
        variant="contained"
        color="primary"
        sx={{ mt: 2 }}>
        Submit
      </Button>
    </Box>
  )
}
