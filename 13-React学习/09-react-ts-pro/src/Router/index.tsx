import {createBrowserRouter} from 'react-router-dom'
import Home from '../pages/Home'
import Detial from '../pages/Detial'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/detail',
    element: <Detial />,
  },
])
export {router}
