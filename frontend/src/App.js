
import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router';
import Main from './components/Main.js'
import Goods from './components/Goods.js'
import GoodsCreate from './components/GoodsCreate.js'
import GoodsUpdate from './components/GoodsUpdate.js'
import Bookstore from './components/Bookstore.js'
import BookCreate from './components/BookstoreCreate.js'
import BookUpdate from './components/BookstoreUpdate.js'
import Fruits from './components/Fruits.js'
import FruitsCreate from './components/FruitsCreate.js'
import FruitsUpdate from './components/FruitsUpdate.js'
import Noodle from './components/Noodle.js'
import NoodleCreate from './components/NoodleCreate.js'
import NoodleUpdate from './components/NoodleUpdate.js'
import Login from './components/Login.js'
import Join from './components/Join.js'

function App() {
  return (
    <>
      <BrowserRouter>
        <header>
          <h1>Frontend(React) + Backend(Mysql) Setting, DB 데이터 입력(C), 수정(U), 출력(R), 삭제(D)</h1>
          <nav>
            <ul>
              <li><Link to='/'>Main</Link></li>
              <li><Link to='/goods'>Goods</Link></li>
              <li><Link to='/bookstore'>Bookstore</Link></li>
              <li><Link to='/fruits'>Fruits</Link></li>
              <li><Link to='/noodle'>Noodle</Link></li>
              <li><Link to='/login'>로그인 회원가입</Link></li>
            </ul>
          </nav>
        </header>
        <main>
          <Routes>
            <Route path='/' element={<Main />}></Route>
            <Route path='/goods' element={<Goods />}></Route>
            <Route path='/goodscreate' element={<GoodsCreate />}></Route>
            <Route path='/goods/:g_code' element={<GoodsUpdate />}></Route>
            <Route path='/bookstore' element={<Bookstore />}></Route>
            <Route path='/bookstorecreate' element={<BookCreate />}></Route>
            <Route path='/bookstore/:CODE' element={<BookUpdate />}></Route>
            <Route path='/fruits' element={<Fruits />}></Route>
            <Route path='/fruitscreate' element={<FruitsCreate />}></Route>
            <Route path='/fruits/:num' element={<FruitsUpdate />}></Route>
            <Route path='/noodle' element={<Noodle />}></Route>
            <Route path='/noodlecreate' element={<NoodleCreate />}></Route>
            <Route path='/noodle/:num' element={<NoodleUpdate />}></Route>
            <Route path='/login' element={<Login />}></Route>
            <Route path='/register' element={<Join />}></Route>
          </Routes>
        </main>
        <footer>
          <address>Copyright&copy;2026 React Frontend_Backend + MySQL allrights reserved.</address>
        </footer>
      </BrowserRouter>
    </>
  );
}

export default App;
