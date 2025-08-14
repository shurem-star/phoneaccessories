import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproduct from './components/Addproduct';
import Getproducts from './components/Getproducts';
import Mpesapayment from './components/Mpesapayment';
import Notfound from './components/Notfound';
import Navbar from './components/Navbar';
import Footer from'./components/Footer';

// import reactrouter dom
import{BrowserRouter,Routes,Route,Link} from "react-router-dom"
function App() {
  return (
    <BrowserRouter>
    <div className="App bg-secondary ">
      <Navbar/>
      {/* include the navigation links  */}
      <nav className='m-4'>
      {/* <Link to="/signup" className='btn btn-danger mx-2'>Signup</Link>
      <Link to="/signin" className='btn btn-secondary mx-2'>Signin</Link>
      <Link to="/addproduct" className='btn btn-info mx-2'>Addproduct</Link>
      <Link to= "/" className='btn btn-warning mx-2'>Getproducts</Link>
       */}
      
      </nav>
      <Routes>
      <Route path ='/signup' element ={<Signup/>}/>
      <Route path ='/signin' element ={<Signin/>}/>
      <Route path ='/addproduct' element ={<Addproduct/>}/>
      <Route path ='/' element ={<Getproducts/>}/>
      <Route path ='/notfound' element ={<Notfound/>}/>
      <Route path ='/navbar' element ={<Navbar/>}/>
      <Route path ='/makepayment' element ={<Mpesapayment/>}/>
      <Route path ='/footer' element ={<Footer/>}/>

      </Routes>
    </div>
    </BrowserRouter>
  );
}

export default App;
