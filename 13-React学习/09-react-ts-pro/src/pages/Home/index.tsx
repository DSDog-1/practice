import './index.css'
import { Tabs } from 'antd-mobile'
import { useEffect, useState } from 'react'
import { fetchChannelAPI, type ChannelItem } from '../../apis/list'

const Home = () => {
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
  return (
    <div className="tabContainer">
      {channels.length > 0 && (
        <Tabs defaultActiveKey={String(channels[0].id)}>
          {channels.map((item) => (
            <Tabs.Tab title={item.name} key={item.id}>
              <div className="listContainer">
                {/* HomeList列表 */}
              </div>
            </Tabs.Tab>
          ))}
        </Tabs>
      )}
      {/*
        <Tabs>
         <Tabs.Tab title='水果' key='fruits'>
            菠萝
          </Tabs.Tab>
          <Tabs.Tab title='蔬菜' key='vegetables'>
            西红柿
          </Tabs.Tab>
          <Tabs.Tab title='动物' key='animals'>
            蚂蚁
          </Tabs.Tab>
        </Tabs>
       */
      }
    </div>
  )
}

export default Home