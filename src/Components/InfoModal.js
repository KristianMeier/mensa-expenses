const temp = () => (
  <Tooltip
    title={TEXT.how_to_use}
    sx={{ ml: 1 }}>
    <IconButton
      size={'large'}
      onClick={handleInfoDialogOpen}>
      <InfoIcon />
    </IconButton>
  </Tooltip>
)

const [infoDialogOpen, setInfoDialogOpen] = useState(false)
const handleInfoDialogOpen = () => setInfoDialogOpen(true)
const handleInfoDialogClose = () => setInfoDialogOpen(false)

const tempTwo = () => (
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
)
