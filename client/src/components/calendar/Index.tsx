import React, { useState } from 'react';
import { Calendar, momentLocalizer, SlotInfo } from 'react-big-calendar';
import moment from 'moment-timezone';
import { Select, Row, Col, Checkbox, Modal, Form, Input, DatePicker, TimePicker, Button } from 'antd';
import 'react-big-calendar/lib/css/react-big-calendar.css';

// ---- Localizer ----
const localizer = momentLocalizer(moment);
const { Option } = Select;


// ---- Event interface ----
interface Event {
  title: string;
  start: Date;
  end: Date;
}

// ---- Component ----
export default function MomentBigCalendar() {
  const [events, setEvents] = useState<Event[]>([
  {
    title: 'Existing Event',
    start: moment.tz('2025-09-08 09:00', 'Asia/Dubai').toDate(),
    end: moment.tz('2025-09-08 11:00', 'Asia/Dubai').toDate(),
  },
  {
    title: 'Team Meeting',
    start: moment.tz('2025-09-08 13:00', 'Asia/Dubai').toDate(),
    end: moment.tz('2025-09-08 14:30', 'Asia/Dubai').toDate(),
  },
  {
    title: 'Client Call',
    start: moment.tz('2025-09-09 10:00', 'Asia/Dubai').toDate(),
    end: moment.tz('2025-09-09 11:00', 'Asia/Dubai').toDate(),
  },
  {
    title: 'Project Review',
    start: moment.tz('2025-09-10 09:30', 'Asia/Dubai').toDate(),
    end: moment.tz('2025-09-10 12:00', 'Asia/Dubai').toDate(),
  },
  {
    title: 'Lunch & Learn',
    start: moment.tz('2025-09-11 12:00', 'Asia/Dubai').toDate(),
    end: moment.tz('2025-09-11 13:00', 'Asia/Dubai').toDate(),
  },
  {
    title: 'Multi-day Conference',
    start: moment.tz('2025-09-12 09:00', 'Asia/Dubai').toDate(),
    end: moment.tz('2025-09-13 17:00', 'Asia/Dubai').toDate(),
  },
  {
    title: 'Webinar',
    start: moment.tz('2025-09-12 14:00', 'Asia/Dubai').toDate(),
    end: moment.tz('2025-09-12 15:30', 'Asia/Dubai').toDate(),
  },
]);

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<SlotInfo | null>(null);
  const [form] = Form.useForm();

  // ---- Open modal when selecting a time slot ----
  const handleSelectSlot = (slotInfo: SlotInfo) => {
    setSelectedSlot(slotInfo);
    setModalVisible(true);
    form.setFieldsValue({
      title: '',
      startDate: moment(slotInfo.start),
      startTime: moment(slotInfo.start),
      endDate: moment(slotInfo.end),
      endTime: moment(slotInfo.end),
    });
  };

  // ---- Submit form ----
  const handleSubmit = (values: any) => {
    const start = moment(values.startDate)
      .hour(values.startTime.hour())
      .minute(values.startTime.minute())
      .tz('Asia/Dubai')
      .toDate();

    const end = moment(values.endDate)
      .hour(values.endTime.hour())
      .minute(values.endTime.minute())
      .tz('Asia/Dubai')
      .toDate();

    const newEvent: Event = {
      title: values.subject,
      start,
      end,
    };

    setEvents([...events, newEvent]);
    setModalVisible(false);
    form.resetFields();
  };

  return (
    <div>
     <Calendar
        localizer={localizer}
        events={events}
        defaultView="month"
        views={['month', 'week', 'day', 'agenda']}
        step={30}
        showMultiDayTimes
        selectable
        style={{ height: 600 }}
        onSelectSlot={handleSelectSlot}
        components={{
            event: ({ event }: any) => (
            <span>
                {moment(event.start).format('HH:mm')} - {moment(event.end).format('HH:mm')} {event.title}
            </span>
            ),
        }}
        />

    <Modal
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        width={800} // wider for 3-column layout
        >
        <Form layout="vertical" form={form} onFinish={handleSubmit}>
            <h3>Calendar Details</h3>

            <Row gutter={16}>
            <Col span={8}>
                <Form.Item
                name="subject"
                label="*Subject"
                rules={[{ required: true, message: 'Subject is required' }]}
                >
                <Input placeholder="Enter subject" />
                </Form.Item>
            </Col>

            <Col span={8}>
                <Form.Item
                name="assignedTo"
                label="*Assigned To"
                rules={[{ required: true }]}
                >
                <Input placeholder="Enter assigned to" />
                </Form.Item>
            </Col>

            <Col span={8}>
                <Form.Item name="location" label="Location">
                <Input placeholder="Enter location" />
                </Form.Item>
            </Col>
            </Row>

            <Row gutter={16}>
            <Col span={8}>
                <Form.Item label="*Start">
                <Input.Group compact>
                    <Form.Item name="startDate" noStyle rules={[{ required: true }]}>
                    <DatePicker style={{ width: '50%' }} />
                    </Form.Item>
                    <Form.Item name="startTime" noStyle rules={[{ required: true }]}>
                    <TimePicker style={{ width: '50%' }} format="HH:mm" />
                    </Form.Item>
                </Input.Group>
                </Form.Item>
            </Col>

            <Col span={8}>
                <Form.Item label="*End">
                <Input.Group compact>
                    <Form.Item name="endDate" noStyle rules={[{ required: true }]}>
                    <DatePicker style={{ width: '50%' }} />
                    </Form.Item>
                    <Form.Item name="endTime" noStyle rules={[{ required: true }]}>
                    <TimePicker style={{ width: '50%' }} format="HH:mm" />
                    </Form.Item>
                </Input.Group>
                </Form.Item>
            </Col>

            <Col span={8}>
                <Form.Item name="allDay" valuePropName="checked">
                <Checkbox>All-Day Event</Checkbox>
                </Form.Item>
            </Col>
            </Row>

            <Row gutter={16}>
            <Col span={8}>
                <Form.Item name="type" label="Type">
                <Select placeholder="--None--">
                    <Option value="meeting">Meeting</Option>
                    <Option value="call">Call</Option>
                    <Option value="task">Task</Option>
                </Select>
                </Form.Item>
            </Col>

            <Col span={16}>
                <Form.Item name="description" label="Description">
                <Input.TextArea rows={1} placeholder="Description" />
                </Form.Item>
            </Col>
            </Row>

            <Form.Item style={{ textAlign: 'right' }}>
            <Button type="primary" htmlType="submit" style={{ marginRight: 8 }}>
                Save
            </Button>
            <Button onClick={() => setModalVisible(false)}>Cancel</Button>
            </Form.Item>
        </Form>
    </Modal>
    </div>
  );
}
