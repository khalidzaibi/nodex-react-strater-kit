import React, { ReactNode, lazy, Suspense, useState } from 'react';
import { Drawer, Row, Col, Tabs, Dropdown, MenuProps, Button } from 'antd';
import {
  FileTextOutlined,
  FileOutlined,
  PhoneOutlined,
  MoreOutlined,
  CalendarOutlined,
  CheckSquareOutlined,
  FileAddOutlined,
  LinkOutlined,
  MessageOutlined
} from '@ant-design/icons';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { CONTACT_SLICE_NAME } from '../../../constants/contacts';
import { setViewDetail } from '../../../store/slices/contacts/contactSlice';
import Followers from './Tabs/Followers';
import RecentUpdates from './Tabs/RecentUpdates';
import { useNavigate } from 'react-router-dom';


// Lazy load main tabs
const PostTab = lazy(() => import('./Tabs/PostTab'));
const FileTab = lazy(() => import('./Tabs/FileTab'));
const LogCallTab = lazy(() => import('./Tabs/LogCallTab'));

// Lazy load More tab content
const NewEventTab = lazy(() => import('./Tabs/NewEventTab'));
const NewTaskTab = lazy(() => import('./Tabs/NewTaskTab'));
const NewNoteTab = lazy(() => import('./Tabs/NewNoteTab'));
const LinkTab = lazy(() => import('./Tabs/LinkTab'));
const PollTab = lazy(() => import('./Tabs/PollTab'));

type TabItemType = {
  key: string;
  label: ReactNode;
  children: ReactNode;
};

export default function View() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { viewDetail, viewDrawer } = useAppSelector((state) => state[CONTACT_SLICE_NAME]);

  const [activeTab, setActiveTab] = useState('newPost');
  const [moreContentKey, setMoreContentKey] = useState<string | null>(null);

  const onClose = () => {
    dispatch(setViewDetail({ data: null, status: false }));
    setActiveTab('newPost');
    setMoreContentKey(null);
    
    const params = new URLSearchParams(window.location.search);
    params.delete('view');
    navigate({ search: params.toString() }, { replace: true });
  };

  // More dropdown menu items
  const moreMenuItems: MenuProps['items'] = [
    { key: 'newEvent', label: 'New Event', icon: <CalendarOutlined /> },
    { key: 'newTask', label: 'New Task', icon: <CheckSquareOutlined /> },
    { key: 'newNote', label: 'New Note', icon: <FileAddOutlined /> },
    { key: 'newLink', label: 'Link', icon: <LinkOutlined /> },
    { key: 'newPoll', label: 'Poll', icon: <MessageOutlined /> },
  ];

  const handleMoreClick = ({ key }: { key: string }) => {
    setMoreContentKey(key); // set content to show in More tab
    setActiveTab('more');   // switch active tab to "More"
  };

  const renderMoreContent = () => {
    switch (moreContentKey) {
      case 'newEvent':
        return <Suspense fallback={<div>Loading Event...</div>}><NewEventTab /></Suspense>;
      case 'newTask':
        return <Suspense fallback={<div>Loading Task...</div>}><NewTaskTab /></Suspense>;
      case 'newNote':
        return <Suspense fallback={<div>Loading Note...</div>}><NewNoteTab /></Suspense>;
      case 'newLink':
        return <Suspense fallback={<div>Loading Link...</div>}><LinkTab /></Suspense>;
      case 'newPoll':
        return <Suspense fallback={<div>Loading Poll...</div>}><PollTab /></Suspense>;
      default:
        return <div>Select an action from More...</div>;
    }
  };

  // Tabs configuration
  const tabsItems: TabItemType[] = [
    { key: 'newPost', label: <span><FileTextOutlined /> Post</span>, children: <Suspense fallback={<div>Loading Post...</div>}><PostTab /></Suspense> },
    { key: 'newFile', label: <span><FileOutlined /> File</span>, children: <Suspense fallback={<div>Loading File...</div>}><FileTab /></Suspense> },
    { key: 'newLogCall', label: <span><PhoneOutlined /> Log a Call</span>, children: <Suspense fallback={<div>Loading Log Call...</div>}><LogCallTab /></Suspense> },
    {
      key: 'more',
      label: (
        <Dropdown menu={{ items: moreMenuItems, onClick: handleMoreClick }} trigger={['click']}>
          <Button type="text"><MoreOutlined /> More</Button>
        </Dropdown>
      ),
      children: renderMoreContent(),
    },
  ];

  return (
    <Drawer
      title={`View ${viewDetail?.first_name} ${viewDetail?.last_name}`}
      width="80%"
      onClose={onClose}
      open={viewDrawer}
      maskClosable={false}
    >
      <Row gutter={16}>
        <Col span={12}>
          <Tabs
            activeKey={activeTab}
            onChange={key => setActiveTab(key)}
            items={tabsItems}
          />
        </Col>

        <Col span={12}>
          <Followers />
        </Col>
      </Row>
      <Row style={{ marginTop: 20 }}>
        <Col span={24}>
          <RecentUpdates />
        </Col>
      </Row>
    </Drawer>
  );
}
