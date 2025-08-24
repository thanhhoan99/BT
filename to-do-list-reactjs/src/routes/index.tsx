
import { UserOutlined} from '@ant-design/icons';
import EmployeeList from '../pages/EmployeeList';


const routes = [
 
  {
    path: '/employee',
    showOnMenu: true,
    icon: <UserOutlined />,
    name: 'Employee',
    index: true,
    element: <EmployeeList />,
    roles: ['Managers', 'Leaders','Users'],
  },

  
];
export default routes;