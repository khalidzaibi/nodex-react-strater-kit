import { Row, Col, Table, Dropdown, Button, MenuProps  } from 'antd';
import topSellers from './../../public/mocks/TopSeller.json';
import Filter from './Filter';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { getContacts } from '../../store/slices/contacts/contactThunks';
import { setViewDetail } from '../../store/slices/contacts/contactSlice';
import { useEffect } from 'react';
import { CONTACT_SLICE_NAME } from '../../constants/contacts';
import { UserAvatar } from '../../utils/composeable/UserAvatar';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { DownOutlined, SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import ViewDetail from './Modal/View';



export default function Index() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { 
    viewDrawer, 
    viewDetail,  
    visibleColumns,
    contacts,
    page,
    perPage,
    total
  } = useAppSelector((state) => state[CONTACT_SLICE_NAME]);

  useEffect(() => {
   dispatch(getContacts({ first_name: 'khalid' }))
  },[dispatch])

  useEffect(() => {
    openUrlComponent();
  }, [contacts]);

  const openUrlComponent = () => {
    const params = new URLSearchParams(location.search);
    const contactId = params.get('view');
    if (contactId && !viewDetail) {
      const record = contacts.find(c => c.id === contactId);
      if (record) {
        viewContactDetail(record);
      }
    }
  }

  const handleEdit = (id: string) => {
    console.log('Edit', id);
    // TODO: Open edit drawer or modal
  };
  const handleDelete = (id: string) => {
    console.log('Delete', id);
    // TODO: Open delete confirmation modal
  };
  const viewContactDetail = (record: any) => {
    dispatch(setViewDetail({
      data: record,
      status: true
    }))
    navigate(`?view=${record.id}`);
  }
  const getActionMenu = (record: any): MenuProps => ({
    items: [
      { key: 'view', label: 'View' },
      { key: 'edit', label: 'Edit' },
      { key: 'delete', label: 'Delete', danger: true },
    ],
    onClick: ({ key }) => {
      if (key === 'view') viewContactDetail(record);
      else if (key === 'edit') handleEdit(record.id);
      else if (key === 'delete') handleDelete(record.id);
    },
  });

  const CONTACT_COLUMNS = [
    {
      title: 'Name',
      dataIndex: 'first_name',
      key: 'first_name',
      render: (_: any, record: any) => (
        <a onClick={() => viewContactDetail(record)} style={{ cursor: 'pointer' }}>
          <UserAvatar fullName={`${record.first_name} ${record.last_name}`} />
        </a>
      ),
    },
    { title: 'Salutation', dataIndex: 'salutation', key: 'salutation' },
    { title: 'Contact Owner', dataIndex: 'contact_owner', key: 'contact_owner' },
    {
      title: 'Primary Contact',
      dataIndex: 'primary_contact',
      key: 'primary_contact',
      render: (_: boolean) => (_ ? 'Yes' : 'No'),
    },
    { title: 'Middle Name', dataIndex: 'middle_name', key: 'middle_name' },
    { title: 'Suffix', dataIndex: 'suffix', key: 'suffix' },
    { title: 'Account Name', dataIndex: 'account_name', key: 'account_name' },
    {
      title: 'Supportal Account',
      dataIndex: 'supportal_account',
      key: 'supportal_account',
      render: (_: string) => <Link to={`mailto:${_}`}>{_}</Link>,
    },
    { title: 'Username', dataIndex: 'username', key: 'username' },
    { title: 'Title', dataIndex: 'title', key: 'title' },
    { title: 'Phone', dataIndex: 'phone', key: 'phone' },
    { title: 'Role / Position', dataIndex: 'role_position', key: 'role_position' },
    { title: 'Mobile', dataIndex: 'mobile', key: 'mobile' },
    {
      title: 'Action',
      key: 'action',
      fixed: 'right' as const,
      width: 80,
      render: (_: any, record: any) => (
        <Dropdown menu={getActionMenu(record)} placement="bottomRight" trigger={['click']}>
          <Button>
            Actions <DownOutlined />
          </Button>
        </Dropdown>
      ),
    },
  ];
  const filteredColumns = CONTACT_COLUMNS.filter(col => visibleColumns.includes(col.key));
  return (
    <div>
      <Row gutter={[16, 16]} justify="end" align="middle">
        <Col>
          <Filter />
        </Col>

        <Col span={24}>
            <Table
              size='small'
              columns={filteredColumns}
              dataSource={contacts}
              rowKey="email"
              scroll={{ x: 'max-content' }}
              // pagination={false}
            />
        </Col>
      </Row>
      {viewDrawer && viewDetail && <ViewDetail />}
    </div>
  );
};
