import { Home } from './Home/Home'
import { LocaleProvider } from './Ui/LocaleProvider'

function App() {
  return (
    <LocaleProvider>
      <Home />
    </LocaleProvider>
  )
}

export default App
