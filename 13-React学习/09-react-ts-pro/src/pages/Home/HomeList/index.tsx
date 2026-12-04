import { Image, List, InfiniteScroll } from 'antd-mobile'
import { useState, useEffect } from 'react'
import type { ListRes } from '../../../apis/list'
import { fetchListAPI } from '../../../apis/list'
import { useNavigate } from 'react-router-dom'

type Props = {
  channel_id: string
}

const HomeList = (props: Props) => {
  const { channel_id } = props
  // 获取列表数据
  const [listRes, setListRes] = useState<ListRes>({
    results: [],
    pre_timestamp: '' + new Date().getTime(),
  })
  useEffect(() => {
    const getList = async () => {
      try {
        const res = await fetchListAPI({
          channel_id: channel_id,
          timestamp: '' + new Date().getTime(),
        })
        setListRes({
          results: res.data.data.results,
          pre_timestamp: res.data.data.pre_timestamp,
        })
      } catch (error) {
        console.log(error)
      }
    }
    getList()
  }, [channel_id])

  // 必要条件：1.hasMore为true 2.小于threshold
  // 开关，标记当前是否还有新数据
  const [hasMore, setHasMore] = useState(true)
  // 加载下一页的函数
  const loadMore = async () => {
    console.log('加载下一页');
    try {
      const res = await fetchListAPI({
        channel_id: channel_id,
        timestamp: listRes.pre_timestamp,
      })
      // 拼接新数据 + 下一次请求的时间戳
      setListRes({
        results: [...listRes.results, ...res.data.data.results],
        pre_timestamp: res.data.data.pre_timestamp,
      })
      // 停止监听
      if (res.data.data.results.length === 0) {
        setHasMore(false)
      }
    } catch (error) {
      console.log(error)
    }
  }
  // 跳转详情页
  const navigate = useNavigate()
  const goToDetail = (id: string) => {
    navigate(`/detail?id=${id}`)
  }
  return (
    <>
      <List>
        {listRes.results.map((item) => (
          <List.Item
            onClick={() => goToDetail(item.art_id)}
            key={item.art_id}
            prefix={
              item.cover.images?.[0] ? (
                <Image
                  src={item.cover.images?.[0]}
                  style={{ borderRadius: 20 }}
                  fit="cover"
                  width={40}
                  height={40}
                />
              ) : null
            }
            description={`${item.aut_name} · ${item.comm_count}评论`}
          >
            {item.title}
          </List.Item>
        ))}
      </List>
      {/* 加载更多 */}
      <InfiniteScroll loadMore={loadMore} hasMore={hasMore} threshold={10} />
    </>
  )
}

export default HomeList