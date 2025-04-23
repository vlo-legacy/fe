import { Button, DatePicker } from "@/components/Atoms"
import { Column } from "@ant-design/charts"
import { SearchOutlined } from "@ant-design/icons"
import { Col, Row, Space } from "antd"
import Form from "antd/es/form/Form"

const data = [
    {
        category: '2009', name: 'Kết quả tuyển sinh', value: 100
    },
    {
        category: '2010', name: 'Kết quả tuyển sinh', value: 115
    },
    {
        category: '2011', name: 'Chỉ tiêu', value: 125
    },
    {
        category: '2012', name: 'Chỉ tiêu', value: 110
    },
    {
        category: '2013', name: 'Kết quả tuyển sinh', value: 150
    },
    {
        category: '2014', name: 'Chỉ tiêu', value: 170
    },
    {
        category: '2015', name: 'Kết quả tuyển sinh', value: 135
    },
    {
        category: '2016', name: 'Chỉ tiêu', value: 180
    },
    {
        category: '2017', name: 'Kết quả tuyển sinh', value: 90
    },
    {
        category: '2018', name: 'Chỉ tiêu', value: 110
    },
    {
        category: '2019', name: 'Kết quả tuyển sinh', value: 75
    },
    {
        category: '2020', name: 'Chỉ tiêu', value: 70
    },
    {
        category: '2021', name: 'Kết quả tuyển sinh', value: 125
    },
    {
        category: '2022', name: 'Chỉ tiêu', value: 140
    },
    {
        category: '2023', name: 'Kết quả tuyển sinh', value: 100
    },
    {
        category: '2024', name: 'Chỉ tiêu', value: 105
    },
]

const config = {
    data,
    xField: 'category',
    yField: 'value',
    seriesFeild: 'name',
    color: ['#f2994a'],
    columnStyle: {
        radius: [10, 10, 0, 0]
    },
    style: {
        inset: 3
    },
    label: {
        text: (d: any) => d.value
    },
    xAxis: {
        title: {
            text: 'Nhóm',
            style: { fontSize: 12 }
        }
    },
    yAxis: {
        title: {
            text: 'Giá trị',
            style: { fontSize: 12 }
        }
    },
    title: 'Biểu đồ số lượng tuyển sinh'
}

const BarChartTuyenSinh: React.FC = () => {
    return (
        <>
            <Form layout='vertical'>
                <Row>
                    <Col span={24}>
                        <Space>
                            <DatePicker label='Năm học' name='year' placeholder='dd/mm/yyyy' picker="year" width="300px"></DatePicker>
                            <Button className='mt-[7px]' type='primary' icon={<SearchOutlined />}></Button>
                        </Space>
                    </Col>
                </Row>
            </Form>
            <Column {...config} />
        </>
    )
}

export default BarChartTuyenSinh;