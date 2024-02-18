import React, { useState } from 'react'
import emailjs from 'emailjs-com'

export const SendFileThree = () => {
  const [sending, setSending] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSending(true)

    // Initialize EmailJS with your user ID
    emailjs.init('vewCrKxqS5W_lq7BU')

    const serviceID = 'default_service'
    const templateID = 'template_qzmp2l9'

    emailjs.sendForm(serviceID, templateID, e.target).then(
      () => {
        alert('Sent!')
        setSending(false)
      },
      (err) => {
        console.error('Failed to send email:', err)
        alert('Failed to send email. Check console for details.')
        setSending(false)
      }
    )
  }

  return (
    <form
      id="form"
      onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="file">File</label>
        <input
          type="file"
          name="file"
          id="file"
        />
      </div>

      <input
        type="submit"
        id="button"
        value={sending ? 'Sending...' : 'Send Email'}
        disabled={sending}
      />
    </form>
  )
}
