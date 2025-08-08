
import Home from './pages/Home'
import  { Toaster } from 'react-hot-toast';
const App = () => {
  return (
    <div className='flex min-h-svh flex-col items-center justify-center'>
      <Home/>
      <Toaster/>
    </div>
  )
}

export default App