import logo from './logo.svg';
import './App.css';
import Header from './Component/Header';
import Footer from './Component/Footer';
import Products from './pages/Products';
import Aboutus from './pages/Aboutus';
import Fifaworldcup from './pages/Fifaworldcup';
import Home from './pages/Home';
import Wheretobuy from './pages/Wheretobuy';
import Counter from './pages/Counter';
import Cartpages from './pages/Cartpages';
import {BrowserRouter,Routes,Route}from 'react-router-dom';
import Upload from './pages/Upload';
import Feedback from './pages/Feedback';
import Updata from './pages/Updata';
import Address from './pages/Address';
import GetFeedback from './pages/GetFeedback';
import GetAddress from './pages/GetAddress';
import AddressEdit from './pages/AddressEdit';
import Fbedit from './pages/Fbedit';
// import UploadEdit from './pages/UploadEdit';
import SingleCurd from './pages/SingleCurd';
import Register from './pages/Registor';
import Login from './pages/Login';
import Validation from './pages/Validation';
                                                                                                                                                                                                                                                                                                                   


function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Header/>
     

      <Routes>
         <Route path ="/" element={<Home/>}/>
        <Route path="/products" element={<Products/>}/>
        <Route path="/Abt" element={<Aboutus/>}/>
       <Route path="/Fifaworldcup" element={<Fifaworldcup/>}/>
        <Route path="/Wheretobuy" element={<Wheretobuy/>}/>
       <Route path="/Counter" element={<Counter/>}/>
       <Route path="/Cartpages" element={<Cartpages/>}/>
       {/* <Route path="/upload" element={<Upload/>}/>
       <Route path="/feedback" element={<Feedback/>}/>
       <Route path='/feedbackget' element={<GetFeedback/>}/> */}
       {/* <Route path='/uget' element={<Updata/>}/>
       <Route path='/address' element={<Address/>}/>
       <Route path='/addressget' element={<GetAddress/>}/>
       <Route path= '/addressedit/:id' element={<AddressEdit/>}/>
       <Route path='/fbedit/:id' element={<Fbedit/>}/> */}
       {/* <Route path='/eupload/:id' element={<UploadEdit/>}/> */}
       {/* <Route path='/single' element={<SingleCurd/>}/>
       <Route path='/registor'element={<Register/>}/>
       <Route path ='/login' element={<Login/>}/>
       <Route path='/validation' element={<Validation/>}/> */}
     
       
      </Routes>
      

      <Footer/>

      </BrowserRouter>
      
    
    </div>
  );
}

export default App;
