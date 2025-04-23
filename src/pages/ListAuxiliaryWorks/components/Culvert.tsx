import React from 'react';
import { Col, Row } from 'antd';
import { Input, Select } from '@/components/Atoms';
import { CrossingDirection, PositionType } from '@/constants/common';
import { DanhMucEnums } from '@/constants/enums';
import { ruleDecimalNumber, validateBigger } from '@/constants/validateCommon';
import { useDanhMuc } from '@/hooks';

export const Culvert: React.FC = () => {
  const [typeCulvert] = useDanhMuc([DanhMucEnums.TypeCulvert]);
  const [typeCulvertSpan] = useDanhMuc([DanhMucEnums.TypeCulvertSpan]);
  const [Rooftop] = useDanhMuc([DanhMucEnums.Rooftop]);
  const [UpstreamSewer] = useDanhMuc([DanhMucEnums.UpstreamSewer]);
  const [DownstreamSewer] = useDanhMuc([DanhMucEnums.DownstreamSewer]);
  const [HeadWall] = useDanhMuc([DanhMucEnums.HeadWall]);
  const [SewerBody] = useDanhMuc([DanhMucEnums.SewerBody]);

  return (
    <div className='flex flex-col gap-2'>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Vị trí'
            placeholder='Chọn vị trí'
            name='position'
            options={PositionType}
            allowClear={true}
            showSearch={true}
            required
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Chiều so với đường'
            placeholder='Chọn Chiều so với đường'
            name='directionType'
            options={CrossingDirection}
            allowClear={true}
            showSearch={true}
            required
          />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Loại cống'
            placeholder='Chọn loại cống'
            name='culvertTypeId'
            options={typeCulvert}
            allowClear={true}
            showSearch={true}
            required
            fieldNames={{
              value: 'id',
              label: 'name'
            }}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Khẩu độ cống'
            placeholder='Chọn khẩu độ cống'
            name='culvertApertureId'
            options={typeCulvertSpan}
            allowClear={true}
            showSearch={true}
            required
            fieldNames={{
              value: 'id',
              label: 'name'
            }}
          />
        </Col>
        <Row gutter={[8, 8]}></Row>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Chiều dài'
            name='length'
            placeholder='Nhập chiều dài'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều dài', 0) }]}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Chiều dài tường đầu'
            name='headWallLength'
            placeholder='Nhập chiều dài tường đầu'
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều dài tường đâu', 0) }]}
          />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Kết cấu thân cống'
            placeholder='Chọn kết cấu thân cống'
            name='bodyStructureId'
            options={SewerBody}
            allowClear={true}
            showSearch={true}
            fieldNames={{
              value: 'id',
              label: 'name'
            }}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Kết cấu đầu cống thượng lưu'
            placeholder='Chọn kết đầu cống thượng lưu'
            name='upstreamHeadStructureId'
            options={UpstreamSewer}
            allowClear={true}
            showSearch={true}
            fieldNames={{
              value: 'id',
              label: 'name'
            }}
          />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Kết cấu đầu cống hạ lưu'
            placeholder='Chọn kết đầu cống hạ lưu'
            name='downstreamHeadStructureId'
            options={DownstreamSewer}
            allowClear={true}
            showSearch={true}
            fieldNames={{
              value: 'id',
              label: 'name'
            }}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Kết cấu tường đầu, tường cánh'
            placeholder='Chọn kết cấu tường đầu, tường cánh'
            name='wallStructureId'
            options={HeadWall}
            allowClear={true}
            showSearch={true}
            fieldNames={{
              value: 'id',
              label: 'name'
            }}
          />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Kết cấu sân thượng, hạ lưu'
            placeholder='Chọn kết sân thượng, hạ lưu'
            name='yardStructureId'
            options={Rooftop}
            allowClear={true}
            showSearch={true}
            fieldNames={{
              value: 'id',
              label: 'name'
            }}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Tải trọng'
            placeholder='Nhập tải trọng'
            name='loadCapacity'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Tải trọng', 0) }]}
          />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        <Col xxl={24} xl={24} sm={24}>
          <Input
            label='Năm xây dựng'
            placeholder='Nhập năm xây dựng'
            name='constructionYear'
            // rules={[
            //     {
            //         pattern: /^[+]?\d+(\.\d+)?$/,
            //         message: 'Chỉ được nhập số và có thể là số thập phân!',
            //     },
            // ]}
          />
        </Col>
      </Row>
    </div>
  );
};
