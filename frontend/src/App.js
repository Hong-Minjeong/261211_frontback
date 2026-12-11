
import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router';
import Main from './components/Main.js'
import Goods from './components/Goods.js'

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
            </ul>
          </nav>
        </header>
        <Routes>
          <Route path='/' element={<Main/>}></Route>
          <Route path='/goods' element={<Goods/>}></Route>
        </Routes>
        <footer>
          <address>Copyright&copy;2026 React Frontend_Backend + MySQL allrights reserved.</address>
        </footer>
      </BrowserRouter>
    </>
  );
}

export default App;
