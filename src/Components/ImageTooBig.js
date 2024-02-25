{
  /* 
        Image Too Big Modal Start
      */
}
{
  /* <Dialog
        open={isModalOpen}
        onClose={handleCloseModal}>
        <DialogContent>
          <DialogContentText>{modalContent}</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseModal}>{TEXT.close}</Button>
        </DialogActions>
      </Dialog> */
}
{
  /* 
        Image Too Big Modal End
      */
}

// const [modalContent, setModalContent] = useState('')

const handleCloseModal = () => {
  setIsModalOpen(false)
}

// const fileInput = e.target.elements.file
// if (fileInput.files[0].size > 10 * 1024 * 1024) {
//   setIsModalOpen(true)
//   setModalContent(TEXT.fileinput_toobig)
//   return
// }
