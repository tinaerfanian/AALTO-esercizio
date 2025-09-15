import React from "react";
import "./../Styles/HeaderComponent.css"; 

interface HeaderComponentProps {
  logo: string;      
  altText?: string;  
}

const HeaderComponent: React.FC<HeaderComponentProps> = ({ logo, altText }) => {
  return (
    <header className="header">
      <div className="header-content">
        <img src={logo} alt={altText || "logo"} className="header-logo" />
      </div>
    </header>
  );
};

export default HeaderComponent;