import { useState } from 'react'
 import menu from './data'
import Title from './Title';
import Categories from './Categories';
import Menu from './Menu';
const category=['all',...new Set(menu.map(item=>item.category))]


function App() {
  const [menuItems,setMenuItems]=useState(menu);
  const [categories,setCategories]=useState(category);
  
  const filterByItems=(category)=>{
    if(category === 'all'){
       setMenuItems(menu);
      return;
    }
    const newItems=menu.filter(item=>item.category===category)
    setMenuItems(newItems);
  }

  return (
    <main>
       <section className="menu">
        <Title text='our menu'></Title>
        <Categories categories={categories} filterByItems={filterByItems}></Categories>
        <Menu menuItems={menuItems}></Menu>
        </section>
    </main>
  )
}

export default App
