# install

npm i

# start

npm start

# start (docker)

docker-compose

# Note - Input for emailjs

emailjs.send(
'service_id',
'template_id',
templateParams,
'public_key'
)

# Explanation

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