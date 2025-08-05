import React from "react";
import ReactDOM from "react-dom/client";
const Header = () => {
  return (
    <div className="header">
      <div className="logo">
        <img src="https://www.logodesign.net/logo/smoking-burger-with-lettuce-3624ld.png?nwm=1&nws=1&industry=food&sf=&txt_keyword=All"></img>
      </div>
      <div className="nav-item">
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
        </ul>
      </div>
    </div>
  );
};
const Applayout = () => {
  return (
    <div className="app">
      <Header />
    </div>
  );
};
const pushToRoot = ReactDOM.createRoot(document.getElementById("root"));
pushToRoot.render(<Applayout />);
