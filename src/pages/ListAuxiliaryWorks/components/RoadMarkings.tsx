import React, { useEffect, useState } from 'react';
import { Col, Form, Row } from 'antd';
import { configTypeMarking } from '../config';
import { Input, Select } from '@/components/Atoms';
import Checkbox from '@/components/Atoms/Checkbox';
import { ruleDecimalNumber, ruleInteger, validateBigger } from '@/constants/validateCommon';
import { typeArrow } from '@/pages/Category/AuxiliaryWorks/TypeRoadMarkings/config';
import { ListAuxiliaryWorksApi } from '@/service/API';

export const RoadMarkings: React.FC = () => {
  const form = Form.useFormInstance();
  const [arrayField, setArrayField] = useState<any[]>([]);
  const [isSameAcreage, setIsSameAcreage] = useState<boolean>(true);
  const [listRoadMarkings, setListRoadMarkings] = useState<any>(null);
  const [dataRoad, setDataRoad] = useState<any>(null);
  const [isDoan, setIsDoan] = useState<boolean>(false);
  const [isVachPhai, setIsVachPhai] = useState<boolean>(false);
  const leftSegmentCount = Form.useWatch('leftSegmentCount', form);
  const rightSegmentCount = Form.useWatch('rightSegmentCount', form);
  const leftLength = Form.useWatch('leftLength', form);
  const rightLength = Form.useWatch('rightLength', form);
  const length = Form.useWatch('length', form);
  const width = Form.useWatch('width', form);
  const segmentCount = Form.useWatch('segmentCount', form);

  const handleChangeType = (value: any) => {
    form.setFieldsValue({
      theoreticalArea: 0,
      leftSegmentCount: null,
      rightSegmentCount: null,
      leftLength: null,
      rightLength: null,
      length: null,
      width: null,
      segmentCount: null
    });
    setArrayField([]);
    const record = listRoadMarkings.find((e: { id: number }) => e.id == value);
    if (record) {
      setArrayField(configTypeMarking[record.markingType]);
      setIsDoan(record.segmentCalculation);
      setIsVachPhai(record.secondSegmentCalculation);
      if (record.frameSize) {
        form.setFieldValue('frameSize', record.frameSize);
      }
      setDataRoad(record);
    }
    console.log(record);
  };

  const onChangeAcreage = (value: any) => {
    setIsSameAcreage(value.target.checked);
  };

  const onGetListAuxiliaryWorks = async () => {
    try {
      const res = await ListAuxiliaryWorksApi.getListRoadMarkings();
      setListRoadMarkings(res?.data?.content);
    } catch (error) {
      setListRoadMarkings([]);
    }
  };

  useEffect(() => {
    onGetListAuxiliaryWorks();
  }, []);

  useEffect(() => {
    const type = dataRoad?.markingType;
    let theoretical = 0;
    switch (type) {
      case 'LONGITUDINAL_SINGLE_LINE':
        if (dataRoad.segmentCalculation) {
          theoretical = dataRoad?.width * dataRoad?.segmentLength * segmentCount;
        } else {
          theoretical = dataRoad?.width * length;
        }
        break;
      case 'LONGITUDINAL_DOUBLE_LINE':
        if (dataRoad.segmentCalculation) {
          if (dataRoad.secondSegmentCalculation) {
            // vạch đôi tính đoạn cả 2 bên
            theoretical =
              dataRoad?.width * dataRoad?.segmentLength * leftSegmentCount +
              dataRoad?.secondWidth * dataRoad?.segmentLength * rightSegmentCount;
          } else {
            // vạch đôi tính đoạn vạch trái
            theoretical =
              dataRoad?.width * dataRoad?.segmentLength * leftSegmentCount + dataRoad?.secondWidth * rightLength;
          }
        } else {
          if (dataRoad.secondSegmentCalculation) {
            // vạch đôi tính đoạn vạch phải
            theoretical =
              dataRoad?.width * leftLength + dataRoad?.secondWidth * dataRoad?.segmentLength * rightSegmentCount;
          } else {
            // vạch đôi không tính đoạn cả 2
            theoretical = dataRoad?.width * leftLength + dataRoad?.secondWidth * rightLength;
          }
        }
        break;
      case 'STOP_LINE':
        theoretical = dataRoad?.length * width;
        break;
      case 'WALKING_LINE':
        theoretical = dataRoad?.length * dataRoad?.segmentGap * segmentCount;
        break;
      case 'SPEED_REDUCTION':
        theoretical = dataRoad?.segmentLength * segmentCount * width;
        break;
      case 'DIRECTION_ARROW':
        const dataArrow = typeArrow.find((e: { value: any }) => e.value == dataRoad.arrowType);
        theoretical = dataArrow.theoretical;
        break;
      case 'DIAMOND_MARKING':
        theoretical = 0.68;
        break;
      default:
        break;
    }

    form.setFieldValue('theoreticalArea', theoretical);
  }, [leftSegmentCount, rightSegmentCount, leftLength, rightLength, length, width, segmentCount]);

  return (
    <div className='flex flex-col gap-2'>
      <Row gutter={[8, 8]}>
        <Col xxl={24} xl={24} sm={24}>
          <Select
            label='Loại vạch kẻ đường'
            placeholder='Chọn loại vạch kẻ đường'
            name='roadMarkingTypeId;'
            options={listRoadMarkings}
            onChange={handleChangeType}
            allowClear={true}
            showSearch={true}
            required
            fieldNames={{
              value: 'id',
              label: 'name'
            }}
          />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        {arrayField.find((e: any) => e === 'segmentLeft') && isDoan && (
          <Col xxl={12} xl={12} sm={12}>
            <Input
              label='Số đoạn của vạch trái'
              name='leftSegmentCount'
              placeholder='Nhập Số đoạn của vạch trái'
              required
              rules={[ruleDecimalNumber, { validator: validateBigger('Số đoạn của vạch trái', 0) }]}
            />
          </Col>
        )}
        {arrayField.find((e: any) => e === 'segmentRight') && isVachPhai && (
          <Col xxl={12} xl={12} sm={12}>
            <Input
              label='Số đoạn của vạch phải'
              name='rightSegmentCount'
              placeholder='Nhập Số đoạn của vạch phải'
              required
              rules={[ruleDecimalNumber, { validator: validateBigger('Số đoạn của vạch phải', 0) }]}
            />
          </Col>
        )}
        {arrayField.find((e: any) => e === 'lengthLeft') && !isDoan && (
          <Col xxl={12} xl={12} sm={12}>
            <Input
              label='Chiều dài vạch trái'
              name='leftLength'
              placeholder='Nhập chiều dài vạch trái'
              required
              rules={[ruleDecimalNumber, { validator: validateBigger('Chiều dài vạch trái', 0) }]}
            />
          </Col>
        )}
        {arrayField.find((e: any) => e === 'lengthRight') && !isVachPhai && (
          <Col xxl={12} xl={12} sm={12}>
            <Input
              label='Chiều dài vạch phải'
              name='rightLength'
              placeholder='Nhập chiều dài vạch phải'
              required
              rules={[ruleDecimalNumber, { validator: validateBigger('Chiều dài vạch phải', 0) }]}
            />
          </Col>
        )}
      </Row>
      <Row gutter={[8, 8]}>
        {arrayField.find((e: any) => e === 'lineLength') && !isDoan && (
          <Col xxl={12} xl={12} sm={12}>
            <Input
              label='Chiều dài(m)'
              name='length'
              placeholder='Nhập chiều dài'
              required
              rules={[ruleDecimalNumber, { validator: validateBigger('Chiều dài', 0) }]}
            />
          </Col>
        )}
        {arrayField.find((e: any) => e === 'lineWidth') && (
          <Col xxl={12} xl={12} sm={12}>
            <Input
              label='Chiều rộng(m)'
              name='width'
              placeholder='Nhập chiều rộng'
              required
              rules={[ruleDecimalNumber, { validator: validateBigger('Chiều rộng', 0) }]}
            />
          </Col>
        )}
        {arrayField.find((e: any) => e === 'segment') && isDoan && (
          <Col xxl={12} xl={12} sm={12}>
            <Input
              label='Số đoạn'
              name='segmentCount'
              placeholder='Nhập Số đoạn'
              required
              rules={[ruleInteger, { validator: validateBigger('Số đoạn', 0) }]}
            />
          </Col>
        )}
        {arrayField.find((e: any) => e === 'segmentWalked') && (
          <Col xxl={12} xl={12} sm={12}>
            <Input
              label='Số đoạn'
              name='segmentCount'
              placeholder='Nhập Số đoạn'
              required
              rules={[ruleInteger, { validator: validateBigger('Số đoạn', 0) }]}
            />
          </Col>
        )}
        {arrayField.find((e: any) => e === 'frameSize') && (
          <Col xxl={12} xl={12} sm={12}>
            <Input label='Kích thước khung' name='frameSize' disabled />
          </Col>
        )}
        <Col xxl={12} xl={12} sm={12}>
          <Input label='Diện tích lý thuyết' name='theoreticalArea' disabled />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Checkbox
            name='actualAreaEqualsTheoretical'
            label='Diện tích thực tế = lý thuyết'
            onChange={onChangeAcreage}
            defaultChecked={true}
          />
        </Col>
        {!isSameAcreage && (
          <Col xxl={12} xl={12} sm={12}>
            <Input
              label='Diện tích thực tế(m2)'
              name='actualArea'
              placeholder='Nhập diện tích thực tế'
              required
              rules={[ruleDecimalNumber, { validator: validateBigger('Diện tích', 0) }]}
            />
          </Col>
        )}
      </Row>
    </div>
  );
};
