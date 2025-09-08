import React from 'react';
import MenuItem from './MenuItem';


const Menu = ({menuItems}) => {
  return (
    <div className="section-container">
     {menuItems.map((item)=>{
        return<MenuItem key={item.id} {...item}></MenuItem>
     })}
    </div>
  );
};

export default Menu;