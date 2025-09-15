import { Spin } from 'antd';

export default function PageLoader() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        minHeight: 200, // ensures some space if outlet is empty
      }}
    >
      <Spin  />
    </div>
  );
}
