import { SidebarClose } from "./SidebarClose";

function HeaderSidebar() {
  return (
    <div className="flex flex-col justify-between">
      <div className="flex justify-end">
        <SidebarClose />
      </div>
      <div className="flex flex-col items-center text-center">
        <img
          src="/images/logo.webp"
          alt="Veranet Telecomunicaciones"
          className="w-14"
        />
        <p className="text-md font-semibold font-heading tracking-normal text-wrap">
          VERANET TELECOMUNICACIONES
        </p>
      </div>
    </div>
  );
}

export default HeaderSidebar;
