import { Button, Dropdown, MenuProps, Space, Input, message, Checkbox } from 'antd';
import { DownOutlined, SearchOutlined, ReloadOutlined, ColumnHeightOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setCreateDrawer, setVisibleColumns } from '../../store/slices/contacts/contactSlice';
import { getContacts } from '../../store/slices/contacts/contactThunks';
import { CONTACT_SLICE_NAME } from '../../constants/contacts';
import CreateContact from './Modal/Index';
import { CONTACT_COLUMNS } from './Columns'; // your columns file

export default function Index() {
  const dispatch = useAppDispatch();
  const { 
    createDrawer,
    visibleColumns
  } = useAppSelector((state) => state[CONTACT_SLICE_NAME])
  const [searchText, setSearchText] = useState('');

  // Actions Dropdown
  const actionItems: MenuProps['items'] = [
    { key: 'add', label: 'Add' },
    { key: 'export', label: 'Export' },
  ];
  const handleActionMenuClick = (e: any) => {
    if (e.key === 'add') dispatch(setCreateDrawer(true));
    else if (e.key === 'export') message.success('Export action clicked!');
  };

  // Search
  const handleSearch = () => {
    message.info(`Searching for: ${searchText}`);
    // TODO: implement actual search logic
  };

  // Reload
  const reloadPage = () => {
    dispatch(getContacts({ name: 'khalid', country: 'US' }));
  };

  // Column show/hide
  const columnMenuItems: MenuProps['items'] = CONTACT_COLUMNS.map(col => ({
    key: col.key,
    label: (
      <Checkbox
        checked={visibleColumns.includes(col.key)}
        onChange={e => {
          const newColumns = e.target.checked
            ? [...visibleColumns, col.key]
            : visibleColumns.filter(k => k !== col.key);
          dispatch(setVisibleColumns(newColumns));
        }}
      >
        {col.title}
      </Checkbox>
    ),
  }));

  return (
    <Space wrap size="middle">
      {createDrawer && <CreateContact />}

      {/* Search Input */}
      <Input
        placeholder="Search..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        size="small"
        suffix={<Button type="primary" icon={<SearchOutlined />} onClick={handleSearch} />}
        style={{ width: 200 }}
      />

      {/* Actions Dropdown */}
      <Dropdown menu={{ items: actionItems, onClick: handleActionMenuClick }} placement="bottomRight">
        <Button>
          Actions <DownOutlined />
        </Button>
      </Dropdown>

      {/* Reload Button */}
      <Button icon={<ReloadOutlined />} onClick={reloadPage} />

      {/* Columns Dropdown */}
      <Dropdown menu={{ items: columnMenuItems }} placement="bottomRight" trigger={['click']}>
        <Button icon={<ColumnHeightOutlined />}>Columns</Button>
      </Dropdown>
    </Space>
  );
}
