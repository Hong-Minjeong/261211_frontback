import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router';

function FruitsCreate() {
  const [form, setForm] = useState({
    name: '',
    price: 0,
    color: '',
    country: '',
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
    axios.post(`http://localhost:9070/fruits`, form)
      .then(() => {
        alert('상품 등록이 완료되었습니다.');
        navigate('/fruits'); //다시 상품 목록 페이지로 이동
      })
      .catch((err) => { console.log(err) });
  }

  return (
    <section>
      <h2>Fruits DB입력을 위한 페이지</h2>
      <form name='과일추가' onSubmit={handleSubmit}>
        <div>
          <label for="name">이름 : </label>
          <input type="text" name='name' id='name' value={form.name} onChange={handleChange} required />
        </div>
        <div>
          <label for="price">가격 : </label>
          <input type="number" name='price' id='price' value={form.price} onChange={handleChange} required />
        </div>
        <div>
          <label for="color">색상 : </label>
          <input type="text" name='color' id='color' value={form.color} onChange={handleChange} required />
        </div>
        <div>
          <label for="country">지역 : </label>
          <input type="text" name='country' id='country' value={form.country} onChange={handleChange} required />
        </div>
        <div>
          <button type='submit' className='btn create'>신규 상품 등록하기</button>
        </div>
      </form>
    </section>
  )
}

export default FruitsCreate