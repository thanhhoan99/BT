/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import "./layout.css";
import { Layout, Menu, Dropdown, Space, type MenuProps, Avatar } from "antd";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { DownOutlined, LogoutOutlined } from "@ant-design/icons";
import routes from "../routes";
import DynamicBreadcrumb from "../pages/DynamicBreadcrumb";

const { Header, Content, Footer, Sider } = Layout;

export default function MainLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const buildMenuItems = (routes: any[]) => {
    return routes.flatMap((route) => {
      if (!route.showOnMenu) return [];

      if (route.children?.some((child: any) => child.showOnMenu)) {
        const childItems = route.children
          .filter((child: any) => {
            return child.showOnMenu;
          })
          .map((child: any) => ({
            key: child.path,
            label: child.name,
            icon: child.icon,
          }));

        return [
          {
            key: route.path,
            label: route.name,
            icon: route.icon,
            children: childItems,
          },
        ];
      }

      return [
        {
          key: route.path,
          label: route.name,
          icon: route.icon,
        },
      ];
    });
  };

  const menuItems = buildMenuItems(routes);

  const handleMenuClick = (e: any) => {
    navigate(e.key);
  };

  const userMenu: MenuProps["items"] = [
    {
      key: "logout",
      label: "Logout",
      icon: <LogoutOutlined />,
    },
  ];

  const siderWidth = collapsed ? 80 : 220;

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* Fixed Sidebar */}
      <Sider
        className="custom-sider shadow-lg"
        theme="light"
        collapsible
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
        width={220}
        style={{
          height: "100vh",
          overflow: "auto", // Cuộn riêng nếu nội dung dài
          position: "fixed",
          left: 0,
          top: 0,
          bottom: 0,
          zIndex: 100,
        }}
      >
        <div
          style={{
            height: 64,
            textAlign: "center",
            paddingTop: 16,
            color: "black",
            fontWeight: "bold",
          }}
        ></div>
        <Menu
          // theme="light"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={handleMenuClick}
        />
      </Sider>

      {/* Main Content */}
      <Layout style={{ marginLeft: siderWidth }}>
        <Header
          className="shadow-lg"
          style={{
            background: "#fff",
            padding: 0,
            display: "flex",
            justifyContent: "space-between",
            paddingRight: 16,
            position: "sticky",
            top: 0,
            zIndex: 99,
          }}
        >
          <div>Search</div>
          <Dropdown menu={{ items: userMenu }} trigger={["click"]}>
            <div
              onClick={(e) => e.preventDefault()}
              style={{
                height: 64,
                padding: "0 16px",
                color: "#000",
                fontWeight: "bold",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Space>
                <Avatar
                  style={{ backgroundColor: "#000000" }}
                  size="small"
                ></Avatar>

                <DownOutlined />
              </Space>
            </div>
          </Dropdown>
        </Header>

        <DynamicBreadcrumb />

        <Content style={{ marginLeft: "16px" }}>
          <div
            style={{
              padding: 24,
              background: "#fff",
              borderRadius: 8,
              minHeight: "calc(100vh - 64px - 64px - 48px)", // Header + Footer + Breadcrumb
            }}
          >
            <Outlet />
          </div>
        </Content>

        <Footer style={{ textAlign: "center" }}>
          Ant Design ©{new Date().getFullYear()} Created by Ant UED
        </Footer>
      </Layout>
    </Layout>
  );
}
