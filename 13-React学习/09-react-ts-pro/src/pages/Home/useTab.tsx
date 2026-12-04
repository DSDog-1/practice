import { useEffect, useState } from 'react'
import { fetchChannelAPI, type ChannelItem } from '../../apis/list'

function useTab() {
    const [channels, setChannels] = useState<ChannelItem[]>(
[])
useEffect(() => {
  const getChannelList = async () => {
    try {
      const res = await fetchChannelAPI()
      setChannels(res.data.data.channels)
    } catch (error) {
      console.log(error)
    }
  }
  getChannelList()
}, [])
return channels
}
export default useTab