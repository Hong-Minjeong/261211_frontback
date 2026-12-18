import React,{ useEffect, useState } from 'react'
import { Navigate, Link, useNavigate } from 'react-router'
import axios from 'axios'

function Main() {
  const username = localStorage.getItem('username');
  const navigate = useNavigate();

  const handleLogout=(e)=>{
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/login');
  }

  return (
    <main>
      <p>
        <strong>{username}</strong>님, 환영합니다.
      </p>
      <button type='button' onClick={handleLogout} className='btn logout_btn'>로그아웃</button>
      <p>
        <Link to='/login'>로그인페이지 이동하기</Link>
      </p>

      <h2>첫페이지 - MAIN콤포넌트</h2>
      <p>MySQL DB에 있는 TABLE 자료들을 REACT에서 불러와 '입력/출력/수정/삭제' 기능을 실습하기</p>
      <dl>
        <dt>기능 추가사항</dt>
        <dd>1. create 메뉴 : 새로운 페이지로 이동하여 자료 입력할 수 있도록 합니다.</dd>
        <dd>2.update 메뉴 : 수정 페이지로 이동하여 자료 수정할 수 있도록 합니다.</dd>
        <dd>3.delete 메뉴 : 해당 id값에 일치하는 자료삭제 요청을 하여 삭제 할 수 있도록 합니다.(axios.delete)</dd>
        <dd>4. 삭제 후 목록을 다시 불러옵니다.(자동갱신)</dd>
        <dd>5. 테이블 하단에 페이지네이션 추가하여 '이전','다음','번호' 클릭 시 해당 페이지가 출력 되도록 합니다.</dd>
        <dd>6. 검색폼을 하단에 추가하여 '검색어' 입력시 해당 자료가 출력이 되도록 합니다.(글입력시, 또는 검색 버튼 클릭시 실행되어야 함)</dd>
        <dd>7. 데이터베이스(DB)에서 자료가 변경되면 자동으로 인식하여 메뉴 목록 옆에 '숫자 뱃지' 가 자동으로 카운트 되도록 합니다.</dd>
      </dl>
    </main>
  )
}

export default Main