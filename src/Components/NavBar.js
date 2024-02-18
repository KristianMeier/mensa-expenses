import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import { useLanguageContext } from '../Context/LanguageContext'

export const NavBar = () => {
  const { changeLanguage, languageButtonText, TEXT } = useLanguageContext()

  return (
    <AppBar
      position="sticky"
      color="default"
      elevation={0}
      sx={{
        borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
        mb: 3,
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}>
      <Toolbar sx={{ flexWrap: 'wrap', justifyContent: 'flex-end' }}>
        <Typography
          variant="h6"
          color="inherit"
          noWrap
          sx={{ flexGrow: 1 }}>
          {TEXT.demo}
        </Typography>
        <Typography
          onClick={changeLanguage}
          variant="button"
          color="text.primary"
          sx={{ my: 1, mx: 1, cursor: 'pointer' }}>
          {languageButtonText}
        </Typography>
      </Toolbar>
    </AppBar>
  )
}
