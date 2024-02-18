import emailjs from 'emailjs-com'

emailjs.init('vewCrKxqS5W_lq7BU')

export const SendFileTwo = () => {
  const btn = document.getElementById('button')

  const send = (event) => {
    event.preventDefault()

    btn.value = 'Sending...'

    const serviceID = 'default_service'
    const templateID = 'template_qzmp2l9'

    emailjs.sendForm(serviceID, templateID, this).then(
      () => {
        btn.value = 'Send Email'
        alert('Sent!')
        console.log('Sent!')
      },
      (err) => {
        btn.value = 'Send Email'
        alert(JSON.stringify(err))
        console.log(JSON.stringify(err))
      }
    )
  }

  return (
    <div>
      <form onSubmit={() => send()}>
        <div>
          <input
            type="file"
            name="file"
            id="file"
          />
        </div>

        <input
          type="submit"
          id="button"
          value="Send Email"
        />
      </form>

      <script
        type="text/javascript"
        src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>

      <script type="text/javascript">emailjs.init('vewCrKxqS5W_lq7BU')</script>
    </div>
  )
}
