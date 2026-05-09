import './App.css'
import { Routes,Route } from 'react-router-dom'
import AdminLayout from './Admin/AdminLayout'
import Dashboard from './Admin/Dashboard'
import Reguser from './Admin/RegUsers'
import FoodCategory from './Admin/FoodCategory'
import FoodMenu from './Admin/FoodMenu'
import LandingPage from './Pages/LandingPage'
import CreateFood from './Admin/CreateFood'
import EditFood from './Admin/EditFood'
import EditUser from './Admin/EditUser'
import EditCategory from './Admin/EditCategory'
import CategoryFoods from './Pages/CategoryFoods'
import Account from './Pages/Account'
import Singlefood from './Admin/SingleFood'
import MyCart from './Pages/MyCart'
import Orders from './Admin/Orders'

function App() {
  

  return (
    <>
      
      <Routes>
        
        <Route path='/' element={<LandingPage /> }> </Route>
        <Route path='account' element={<Account/>}/>
        <Route path='myCart' element={<MyCart/>}/>
        <Route path='/food-menu/category/:category' element={<CategoryFoods />} />
        <Route path='/food-menu/item/:id' element={<Singlefood/>}/>      

        {/* admin ka shuru haii */}
        <Route  element={<AdminLayout/>}>
        <Route path='admin' element={<Dashboard/>}/>
        <Route element={<Dashboard/>} path='/dash'/>
        <Route element={<CreateFood />} path='/create-food' />
        <Route element={<EditFood />} path='/food-menu/edit/:id' />
        <Route element={<EditUser />} path='/reg-users/edit/:id' />
        <Route element={<EditCategory />} path='/food-category/edit/:categoryId' />
        <Route element={<Reguser/>} path='/reg-users'/>
        <Route element={<FoodCategory/>}  path='/food-category'/>
        <Route element={<FoodMenu/>} path='/food-menu'/>
        <Route element={<Orders/>} path='/orderss'/>
        
        </Route>
        
      
      </Routes>

          </>
          
  )
}

export default App