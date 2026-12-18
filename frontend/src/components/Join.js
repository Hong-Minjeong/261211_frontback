import React, { useState } from 'react';
import axios from 'axios';

function Join() {
  const [form,setForm]= useState({
    username:'',
    password:'',
    confirmPassword:''
  });

  const [error,setError] = useState('');
  const [success,setSuccess] = useState('');

  const handleChange=(e)=>{
    const {name, value} = e.target;
    setForm({
      ...form,
      [name]:value
    })
    setError(''); // 에러 초기화
    setSuccess('');
  }

  // 가입하기 버튼 클릭 시 유효성 검사를 하여 모든 내용을 서버로 전송하게 하기
  const handleSubmit=async (e)=>{
    e.preventDefault();
    if(!form.username.trim()){
      setError('아이디를 입력하세요');
      return;
    }
    if(form.password.length<4){
      setError('비밀번호는 4자 이상으로 입력하세요');
      return;
    }

    if(form.password !== form.confirmPassword){
      setError('비밀번호가 맞지 않습니다.');
      return;
    }
      
    // 위 3가지의 유효성 검사 모두 통과시 백엔드에 넘기기
    try{
      await axios.post('http://localhost:9070/register',{
        username:form.username,
        password:form.password
      });
      setSuccess('회원가입이 완료되었습니다.')

      //전송 종료시 기존값은 초기화
      setForm({
        username:'',
        password:'',
        confirmPassword:''
      })
    } catch(err){
      setError(err.response?.data?.error || '회원가입실패');
    }
  }


  return (
    <section>
      <h2>회원가입</h2>
      <form onSubmit={handleSubmit}>
        <p>
          <label htmlFor="username">아이디: </label>
          <input type="text" 
            id='username'
            name='username'
            value={form.username}
            onChange={handleChange}
            required
          />
        </p>
        <p>
          <label htmlFor="password">비밀번호: </label>
          <input type="password" 
            id='password'
            name='password'
            value={form.password}
            onChange={handleChange}
            required
          />

          <label htmlFor="confirmPassword">비밀번호 확인: </label>
          <input type="password" 
            id='confirmPassword'
            name='confirmPassword'
            placeholder='비밀번호 확인'
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />
        </p>
        <p>
          <button type='submit'>회원가입</button>
        </p>
        {/* 회원가입시 에러가나면 빨간색으로 문자 출력 */}
        {error &&
          <p style={({color:'#ff0000'})}>{error}</p>
        }

        {/* 조건부 렌더링 공식 : 조건에 맞으면 실행 */}

         {/* 회원가입이 성공이면 초록 문자로 출력 */}
        {success && <p style={{color:"#00ff00"}}>{success}</p>}
      </form>
    </section>
  )
}

export default Join