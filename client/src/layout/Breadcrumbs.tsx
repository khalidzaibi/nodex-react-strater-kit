import { Breadcrumb } from 'antd';
import { Link, useLocation } from 'react-router-dom';

export default function Breadcrumbs() {
  const location = useLocation();
  const pathSnippets = location.pathname.split('/').filter(Boolean);

  const breadcrumbItems = [
    { title: <Link to="/">Home</Link> },
    ...pathSnippets.map((_, index) => {
      const url = `/${pathSnippets.slice(0, index + 1).join('/')}`;
      const label =
        pathSnippets[index].charAt(0).toUpperCase() +
        pathSnippets[index].slice(1);
      return { title: <Link to={url}>{label}</Link> };
    }),
  ];

  return <Breadcrumb items={breadcrumbItems} />;
}
