import React from 'react';

const Categories = ({categories,filterByItems}) => {
  return (
    <div className="Categories">
      {categories.map((category)=>{
        return <button type='button' key={category} className='btn' onClick={()=>filterByItems(category)}>{category}</button>
      })}
    
    </div>
  );
};

export default Categories;