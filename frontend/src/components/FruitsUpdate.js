import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router';

function FruitsUpdate() {
  const { num } = useParams();
  const [form, setForm] = useState({
    name: '',
    price: 0,
    color: '',
    country: '',
  });

  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:9070/fruits/${num}`)
      .then(res => {
        console.log('서버 응답 값: ', res.data);
        setForm(res.data);
      })
      .catch(err => console.log(err))
  },[num])

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'price' ? Number(value) : value
    }));
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.put(`http://localhost:9070/fruits/${num}`, { name: form.name, price: form.price, color: form.color, country: form.country })
      .then(() => {
        alert('상품 수정이 완료되었습니다.');
        navigate('/fruits');
      })
      .catch(err=>console.log(err))
  }

  return (
    <section>
      <h2>Fruits 데이터 수정(업데이트)를 위한 문서입니다.</h2>
      <form name='과일수정' onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">이름 : </label>
          <input type="text" name='name' id='name' value={form.name} onChange={handleChange} required />
        </div>
        <div>
          <label htmlFor="price">가격 : </label>
          <input type="number" name='price' id='price' value={form.price} onChange={handleChange} required />
        </div>
        <div>
          <label htmlFor="color">색상 : </label>
          <input type="text" name='color' id='color' value={form.color} onChange={handleChange} required />
        </div>
        <div>
          <label htmlFor="country">지역 : </label>
          <input type="text" name='country' id='country' value={form.country} onChange={handleChange} required />
        </div>
        <div>
          <button type='submit' className='btn create'>수정하기</button>
        </div>
      </form>
    </section>
  )
}

export default FruitsUpdate