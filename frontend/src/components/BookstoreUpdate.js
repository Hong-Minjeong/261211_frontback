import React, { useState, useEffect } from 'react'
import axios from 'axios';
import { useNavigate, useParams } from 'react-router';

function BookstoreUpdate() {
  // 경로에서 코드에 해당하는 데이터를 가져오기
  // 사용자가 수정할 데이터
  const{CODE} = useParams();
  const [form,setForm]=useState({CODE:'',
    NAME:'',
    AREA1:'',
    AREA2:'',
    AREA3:'',
    BOOK_CNT:'',
    OWNER_NM:'',
    TEL_NUM:'',
});
  const navigate = useNavigate();

  useEffect(()=>{
    axios.get(`http://localhost:9070/bookstore/${CODE}`)
    .then(
      res => {
        console.log('서버 응답 값',res.data);
        setForm(res.data);
      }
    )
    .catch(err=>console.log(err))

  },[CODE]);

  const handleChange=(e)=>{
    const { name, value } = e.target;
    setForm({
      ...form, //기존 배열값에 이어 데이터 추가
      [name]:value
    });
  }

  const handleSubmit=(e)=>{
    e.preventDefault();

    axios.put(`http://localhost:9070/bookstore/${CODE}`,{NAME:form.NAME, AREA1:form.AREA1, AREA2:form.AREA2,AREA3:form.AREA3, BOOK_CNT:form.BOOK_CNT, OWNER_NM:form.OWNER_NM,TEL_NUM:form.TEL_NUM})
    .then(()=>{
      alert('상품 수정이 완료되었습니다.');
      navigate('/bookstore');
    })
    .catch(err=>console.log(err))
  }

  return (
    <section>
      <h2>Bookstore 데이터 수정(업데이트)를 위한 문서입니다.</h2>
      <form name='북스토어수정' onSubmit={handleSubmit}>
        <div>
          <label htmlFor="CODE">CODE : </label>
          <input type="text" id='CODE' name='CODE' value={form.CODE} readOnly />
        </div>
        <div>
          <label htmlFor="NAME">서점명 : </label>
          <input type="text" id='NAME' name='NAME' value={form.NAME} onChange={handleChange} />
        </div>
        <div>
          <label htmlFor="AREA1">지역1(시) : </label>
          <select name="AREA1" id="AREA1" value={form.AREA1} onChange={handleChange} required>
            <option value="">지역을 선택하세요</option>
            <option value="서울">서울</option>
            <option value="경기">경기</option>
            <option value="경남">경남</option>
            <option value="광주">광주</option>
            <option value="강원">강원</option>
            <option value="대전">대전</option>
            <option value="대구">대구</option>
            <option value="부산">부산</option>
            <option value="제주">제주</option>
          </select>
        </div>
        <div>
          <label htmlFor="AREA2">지역2(군): </label>
          <select type="text" name="AREA2" id="AREA2" value={form.AREA2} onChange={handleChange} required>
            <option value="">지역을 선택하세요</option>
            <option value="서초">서초</option>
            <option value="성남">성남</option>
            <option value="남구">남구</option>
            <option value="창원">창원</option>
            <option value="서귀포">서귀포</option>
            <option value="수영">수영</option>
            <option value="경기">경기</option>
            <option value="동해">동해</option>
          </select>
        </div>
        <div>
          <label htmlFor="AREA3">지역3(동): </label>
          <select type="text" name="AREA3" id="AREA3" value={form.AREA3} onChange={handleChange} required>
            <option value="">지역을 선택하세요</option>
            <option value="방배">방배</option>
            <option value="청담">청담</option>
            <option value="구기">구기</option>
            <option value="인사">인사</option>
            <option value="명동">명동</option>
            <option value="익선">익선</option>
            <option value="삼청">삼청</option>
            <option value="경화">경화</option>
            <option value="분당">분당</option>
            <option value="심곡">심곡</option>
          </select>
        </div>
        <div>
          <label htmlFor="BOOK_CNT">상품 개수: </label>
          <input type="number" name="BOOK_CNT" id="BOOK_CNT" value={form.BOOK_CNT} onChange={handleChange} required />
        </div>
        <div>
          <label htmlFor="OWNER_NM">대표자명: </label>
          <input type="text" name="OWNER_NM" id="OWNER_NM" value={form.OWNER_NM} onChange={handleChange} required />
        </div>
        <div>
          <label htmlFor="TEL_NUM">전화번호: </label>
          <input type="text" name="TEL_NUM" id="TEL_NUM" value={form.TEL_NUM} onChange={handleChange} placeholder='02-1234-5678' required />
        </div>
        <div className='table_bottom'>
          <button type='submit' className='btn create'>수정하기</button>
        </div>
      </form>
    </section>
  )
}

export default BookstoreUpdate