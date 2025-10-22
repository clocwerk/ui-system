import { useState } from "react";
import { ChevronDown } from "lucide-react";

import "./SidebarMenu.css";

interface MenuItem {
  label: string;
  children?: MenuItem[];
}

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  items: MenuItem[];
}

export const SidebarMenu: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  items,
}) => {
  const [expanded, setExpanded] = useState<string | null>(null);

  const toggleExpand = (label: string) => {
    setExpanded((prev) => (prev === label ? null : label));
  };

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        <ul className="menu-list">
          {items.map((item) => {
            const isExpanded = expanded === item.label;
            return (
              <li key={item.label}>
                <div
                  className="menu-item"
                  onClick={() => item.children && toggleExpand(item.label)}
                >
                  <span>{item.label}</span>
                  {item.children && (
                    <ChevronDown
                      className={`chevron ${isExpanded ? "rotated" : ""}`}
                      size={16}
                    />
                  )}
                </div>

                {item.children && (
                  <div
                    className={`submenu-wrapper ${isExpanded ? "open" : ""}`}
                  >
                    <ul className="submenu">
                      {item.children.map((sub) => (
                        <li key={sub.label}>{sub.label}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
};
