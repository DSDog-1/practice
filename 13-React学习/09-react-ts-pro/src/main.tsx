import { createRoot } from 'react-dom/client'
import {router} from './Router'
import {RouterProvider} from 'react-router-dom'
import {fetchChannelAPI} from './apis/list'
fetchChannelAPI().then(res => {
  console.log(res.data.data.channels)
})

createRoot(document.getElementById('root')!).render(
    <RouterProvider router={router} />
)
