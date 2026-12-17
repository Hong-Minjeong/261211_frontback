import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router';

function BookstoreCreate() {

  // const [form, setForm] = useState([]);
  const [form, setForm] = useState({
    // CODE:'',
    NAME: '',
    AREA1: '',
    AREA2: '',
    AREA3: '',
    BOOK_CNT: 0,
    OWNER_NM: '',
    TEL_NUM: '',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      // 삼항으로 값이 bookcnt일때만 num(값)을 넣고 아니면 그냥 value를 넣어라
      [name]: name === 'BOOK_CNT' ? Number(value) : value
    }));
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post(`http://localhost:9070/book_store`, form)
      .then(() => {
        alert('상품 등록이 완료되었습니다.');
        navigate('/bookstore'); //다시 상품 목록 페이지로 이동
      })
      .catch((err) => { console.log(err) });
  }

  return (
    <>
      <section>
        <h2>BookStore DB입력을 위한 페이지</h2>
        <form name="상품등록" onSubmit={handleSubmit}>
          {/* <div>
          <label for="CODE">코드: </label>
          <input type="text" name="CODE" id="CODE" value={form.CODE} onChange={handleChange}/>
        </div> */}
          <div>
            <label htmlFor="NAME">서점명: </label>
            <input type="text" name="NAME" id="NAME" value={form.NAME} onChange={handleChange} required />
          </div>
          <div>
            <label htmlFor="AREA1">지역1(시): </label>
            <select type="text" name="AREA1" id="AREA1" value={form.AREA1} onChange={handleChange} required>
              <option value="">지역을 선택하세요</option>
              <option value="서울">서울</option>
              <option value="경기">경기</option>
              <option value="경남">경남</option>
              <option value="광주">광주</option>
              <option value="강원">강원</option>
              <option value="대전">대전</option>
              <option value="대구">대구</option>
              <option value="부산">부산</option>
              <option value="제주도">제주도</option>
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
            <input type="number" name="TEL_NUM" id="TEL_NUM" value={form.TEL_NUM} onChange={handleChange} placeholder='02-1234-5678' required />
          </div>
          <div className='table_bottom'>
            <button type='submit' className='btn create'>신규 상품 등록하기</button>
          </div>
        </form>
      </section>


    </>
  )
}

export default BookstoreCreate