import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router';

function NoodleCreate() {
  const [form, setForm] = useState({
    name: '',
    company: '',
    kind: '',
    price: 0,
    e_date: '0',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'price' ? Number(value) : value
    }));
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post(`http://localhost:9070/noodle`, form)
      .then(() => {
        alert('상품 등록이 완료되었습니다.');
        navigate('/noodle'); //다시 상품 목록 페이지로 이동
      })
      .catch((err) => { console.log(err) });
  }


  return (
    <section>
      <h2>Noodle DB입력을 위한 페이지</h2>
      <form name="상품등록" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">이름: </label>
          <input type="text" name='name' id='name' value={form.name} onChange={handleChange} required/>
        </div>
        <div>
          <label htmlFor="company">회사: </label>
          <input type="text" name='company' id='company' onChange={handleChange} value={form.company} required/>
        </div>
        <div>
          <label htmlFor="kind">종류: </label>
          <input type="text" name='kind' id='kind' value={form.kind} onChange={handleChange} required/>
        </div>
        <div>
          <label htmlFor="price">가격: </label>
          <input type="number" name='price' id='price' onChange={handleChange} value={form.price} required/>
        </div>
        <div>
          <label htmlFor="e_date">유효기간: </label>
          <input type="date" name='e_date' id='e_date' onChange={handleChange} value={form.e_date} placeholder='20261217' required/>
        </div>
        <div>
          <button type='submit' className='btn create'>상품 등록</button>
        </div>

      </form>
    </section>
  )
}

export default NoodleCreate