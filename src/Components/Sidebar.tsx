
import { PanelMenu } from "primereact/panelmenu";
import { useNavigate } from "react-router-dom";

interface SidebarProps {
  visible: boolean; 
  onHide: () => void;
}

export default function SidebarMenu({ visible, onHide }: SidebarProps) {
  const navigate = useNavigate();

  const items = [
    { label: "Dashboard", icon: "pi pi-fw pi-home", command: () => navigate("/") },
    {
      label: "Users",
      icon: "pi pi-fw pi-users",
      items: [
        {
          label: "Add User",
          icon: "pi pi-fw pi-user-plus",
          command: () => navigate("/add-user"),
        },
        
        { 
          label: "User List",
           icon: "pi pi-fw pi-list",
          command: () => navigate("/user"),
         },
      ],
    },
  ];

  return (
    <>
      <aside className={`sidebar ${visible ? "show" : ""}`}>
        <PanelMenu model={items} />
      </aside>
      {visible && <div className="overlay" onClick={onHide}></div>}
    </>
  );
};


