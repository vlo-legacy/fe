import { Button, DatePicker } from "@/components/Atoms"
import { Column, Pie, PieConfig } from "@ant-design/charts"
import { SearchOutlined } from "@ant-design/icons"
import { Col, Row, Space } from "antd"
import Form from "antd/es/form/Form"

const data = [
    {
        type: 'Khá', value: 107
    },
    {
        type: 'Giỏi', value: 38,
    },
    {
        type: 'Xuất sắc', value: 5,
    },
    {
        type: 'Trung bình', value: 128,
    },
]

const config: PieConfig = {
    data,
    angleField: 'value',
    colorField: 'type',
    radius: 0.8,
    label: {
        text: (d: any) => `${d.type}\n ${d.value}`,
        position: 'spider',
    },
    legend: {
        color: {
            title: false,
            position: 'bottom',
            rowPadding: 5,
        }
    },
}

const PieChart: React.FC = () => {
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
            <div className="text-center mt-4">
                <Pie {...config} />
                <label className="mt-[10px] font-bold text-base"> Biểu đồ xếp loại học lực</label>
            </div>
        </>
    )
}

export default PieChart;