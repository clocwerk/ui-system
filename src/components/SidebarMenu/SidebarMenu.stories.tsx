import { useState } from "react";
import { SidebarMenu } from "./SidebarMenu";
import { Button } from "../../stories/Button";

export default { title: "Navigation/SidebarMenu", component: SidebarMenu };

const items = [
  { label: "Dashboard" },
  {
    label: "Settings",
    children: [
      { label: "Profile" },
      { label: "Account" },
      { label: "Notifications" },
    ],
  },
  {
    label: "Projects",
    children: [{ label: "Active" }, { label: "Archived" }],
  },
];

export const Default = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button primary label="Open Menu" onClick={() => setOpen(true)} />
      <SidebarMenu isOpen={open} onClose={() => setOpen(false)} items={items} />
    </>
  );
};
