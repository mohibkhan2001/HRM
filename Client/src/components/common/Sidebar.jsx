const Sidebar = () => {
  return (
    <div className="common_sidebar bg-surface-hover max-w-xs h-full">
      <div className="sidebar_top px-20">
        <div className="w-full flex items-center gap-5">
            <img src="./src/assets/images/Icon.png" alt="HRM360 Icon" height={35} width={35}/>
            <h1 className="text-lg font-bold">HRM360</h1>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
