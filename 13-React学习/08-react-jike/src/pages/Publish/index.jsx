import {
  Card,
  Breadcrumb,
  Form,
  Button,
  Radio,
  Input,
  Upload,
  Space,
  Select
} from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import './index.scss'
import ReactQuill from 'react-quill-new'
import 'react-quill-new/dist/quill.snow.css'
import { createArticleAPI, getArticleById, updateArticleAPI } from '@/apis/article'
import { useState, useEffect } from 'react'
import { message } from 'antd'
import { useChannel } from '@/hooks/useChannel'



const { Option } = Select

const Publish = () => {
  const navigate = useNavigate()
  // 获取频道列表
  const { channelList } = useChannel()
  // 提交表单
  const onFinish = async (formValues) => {
    // 校验图片数量
    if (imgList.length !== imgType) {
      return message.warning(`请上传${imgType}张图片`)
    }
    const { title, channel_id, content } = formValues
    // 处理数据
    const reqData = {
      title,
      content,
      cover: {
        type: imgType,  // 封面模式
        // 上传成功的图片在 response.data.url，回填的图片在 url
        images: imgList
          .map(item => item.response?.data?.url || item.url)
          .filter(Boolean)
      },
      channel_id
    }
    try {
      if (articleId) {
        // 编辑文章
        await updateArticleAPI({ ...reqData, id: articleId })
        message.success('编辑成功')
      } else {
        // 发布文章
        await createArticleAPI(reqData)
        message.success('发布成功')
      }
      navigate('/article')
    } catch (error) {
      console.error('提交失败:', error)
      message.error(error?.response?.data?.message || '提交失败，请稍后重试')
    }
  }
  // 上传图片
  const [imgList, setImgList] = useState([])
  const onChange = (value) => {
    console.log('上传图片中', value)
    setImgList(value.fileList)
  }
  // 处理封面类型改变
  const [imgType, setImgType] = useState(0)
  const onTypeChange = (e) => {
    console.log('封面类型改变', e.target.value)
    setImgType(e.target.value)
  }
  // 回填数据
  const [searchParams] = useSearchParams()
  const articleId = searchParams.get('id')
  // 获取实例
  const [form] = Form.useForm()
  useEffect(() => {
    // 通过id获取数据
    async function getArticleDetail() {
      const res = await getArticleById(articleId)
      // 缓存数据
      const data = res.data
      // 防止 cover 字段缺失导致回填崩溃
      const cover = data.cover || { type: 0, images: [] }
      form.setFieldsValue({
        ...data,
        type: cover.type
      })
      // 回填图片
      setImgType(cover.type)
      setImgList(cover.images.map(url => ({ url })))
    }
    // 有id时，回填数据
    if (articleId) {
      getArticleDetail()
    }
    }, [articleId, form])
  return (
    <div className="publish">
      <Card
        title={
          <Breadcrumb items={[
            { title: <Link to={'/'}>首页</Link> },
            { title: `${articleId ? '编辑文章' : '发布文章'}` },
          ]}
          />
        }
      >
        <Form
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 16 }}
          initialValues={{ type: 0 }}
          onFinish={onFinish}
          form={form}
        >
          <Form.Item
            label="标题"
            name="title"
            rules={[{ required: true, message: '请输入文章标题' }]}
          >
            <Input placeholder="请输入文章标题" style={{ width: 400 }} />
          </Form.Item>
          <Form.Item
            label="频道"
            name="channel_id"
            rules={[{ required: true, message: '请选择文章频道' }]}
          >
            <Select placeholder="请选择文章频道" style={{ width: 400 }}>
              {channelList.map(item => (
                <Option key={item.id} value={item.id}>{item.name}</Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item label="封面">
            <Form.Item name="type">
              <Radio.Group onChange={onTypeChange}>
                <Radio value={1}>单图</Radio>
                <Radio value={3}>三图</Radio>
                <Radio value={0}>无图</Radio>
              </Radio.Group>
            </Form.Item>
            {imgType !== 0 && (
              <Upload
                listType="picture-card"  // 选择文件框的样式
                showUploadList  // 是否显示上传列表
                action={'https://geek.itheima.net/v1_0/upload'}
                name="image"
                onChange={onChange}
                maxCount={imgType}
                fileList={imgList}
              >
                <div style={{ marginTop: 8 }}>
                  <PlusOutlined />
                </div>
              </Upload>
            )}
          </Form.Item>
          <Form.Item
            label="内容"
            name="content"
            rules={[{ required: true, message: '请输入文章内容' }]}
          >

            <ReactQuill
              className="publish-quill"
              theme="snow"
              placeholder="请输入文章内容"
            />
          </Form.Item>

          <Form.Item wrapperCol={{ offset: 4 }}>
            <Space>
              <Button size="large" type="primary" htmlType="submit">
                {articleId ? '编辑文章' : '发布文章'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}

export default Publish