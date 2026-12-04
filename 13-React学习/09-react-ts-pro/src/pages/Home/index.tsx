import './index.css'
import { Tabs } from 'antd-mobile'
import useTab from './useTab'
import HomeList from './HomeList'

const Home = () => {
  const channels = useTab()

  return (
    <div className="tabContainer">
      {channels.length > 0 && (
        <Tabs defaultActiveKey={String(channels[0].id)}>
          {channels.map((item) => (
            <Tabs.Tab title={item.name} key={item.id}>
              <div className="listContainer">
                {/* HomeList列表 */}
                <HomeList channel_id={'' + item.id} />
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