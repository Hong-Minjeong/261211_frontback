import axios from 'axios';
import React, { useState } from 'react'
import { Link,useNavigate } from 'react-router'

function Login() {
  const [form, setForm] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const navigate=useNavigate();

  // 폼 내용 입력시 발생되는 함수
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setError('');
  }

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:9070/login', {username: form.username,
        password: form.password});

      // 사용자 인증
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('username', form.username);
      alert('로그인 성공!');

      navigate('/');
    } catch (err) {
      setError('로그인 실패: 아이디와 비밀번호를 다시 확인하세요.');
    }
  }


  return (
    <section>
        <h2 className='title2'>로그인 폼</h2>

      <form onSubmit={handleSubmit} className='logform'>
        <p>
          <label htmlFor="username" className='blind'>아이디 : </label>
          <input type="text" id='username' name='username' placeholder='아이디 입력' required value={form.username} onChange={handleChange} className='logform_input' />
        </p>
        <p>
          <label htmlFor="password" className='blind'>비밀번호 : </label>
          <input type="password" id='password' name='password' value={form.password} onChange={handleChange} placeholder='비밀번호 입력'  className='logform_input' required />
        </p>
        <p>
          <input type="submit" value="로그인" className='btn login_btn' />
        </p>
        { error&& <p style={{color:'red'}}>{error}</p>}
        <p className='logform_search'>
          <Link to='/id_search'>아이디 찾기</Link>&#10072;
          <Link to='/pw_search'>비밀번호 찾기</Link>&#10072;
          <Link to='/register'>회원가입</Link>
        </p>
        {/* 카카오 로그인 api서비스 */}

      </form>
      <br />
      <dl>
        <dt>*로그인 구현 전체 구성</dt>
        <dd>1. 프론트엔드(React) : 로그인 폼 작성, 로그인 버튼 클릭 시 서버에 인증 요청하기, 회원가입 폼 작성, 회원정보 입력 후 '가입하기'클릭 시 서버에 데이터 입력</dd>
        <dd>2. 백엔드(Node.js+Express) :  로그인 처리, JWT토큰 발급하기</dd>
        <dd>3. 데이터베이스(MYSQL): DB입력/출력하기</dd>
        <dd>4. 보안 : 비밀번호는 bycrypt로 암호화되어 저장, JWT로 인증을 유지함</dd>
      </dl>

      <dl>
        <dt>1. 데이터베이스 테이블설계(member)</dt>
        <dd>
          CREATE TABLE users (
          id INT AUTO_INCREMENT PRIMARY KEY,<br />
          username VARCHAR(100) UNIQUE NOT NULL,<br />
          password VARCHAR(255) NOT NULL,<br />
          datetime TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
          )<br /><br />
        </dd>
        <dt>2. 데이터 입력 테스트, 회원정보 입력하기(INSERT INTO)</dt>
        <dd>
          INSERT INTO user VALUES('1','aaaa','1234',2026-12-18');<br />
          INSERT INTO user VALUES('2','bbb','12234'',2026-12-18');<br />
          INSERT INTO user VALUES('3','ccccc','112234',2026-12-18');<br />
          INSERT INTO user VALUES('4','ddd','1234',2026-12-18');<br />
          INSERT INTO user VALUES('5','eeeeeee','1234',2026-12-18');
        </dd>
        <dt>3. UI화면 설계 = 로그인 회원가입 폼 구현</dt>

      </dl>

    </section>
  )
}

export default Login