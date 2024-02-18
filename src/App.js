import { Layout } from './Components/Layouts'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { NAVIGATION } from './Constants/constants'
import { ReceiptPageNew } from './Pages/ReceiptPageNew'

export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route
            index
            element={<ReceiptPageNew />}
          />
          <Route
            path={NAVIGATION.frontpage}
            element={<ReceiptPageNew />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
