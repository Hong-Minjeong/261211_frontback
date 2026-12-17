import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router';

function NoodleUpdate() {
  const {num} = useParams();
  const [form, setForm] = useState({
    name: '',
    company: '',
    kind: '',
    price: 0,
    e_date: '',
  });

  const navigate = useNavigate();

  useEffect(()=>{
    axios.get(`http://localhost:9070/noodle/${num}`)
    .then(res=>{
        console.log('서버 응답 값',res.data);
        setForm(res.data);
    })
    .catch(err=>console.log(err))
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

    axios.put(`http://localhost:9070/noodle/${num}`,{name:form.name, company:form.company,kind:form.kind,price:form.price,e_date:form.e_date} )
      .then(() => {
        alert('상품 수정이 완료되었습니다.');
        navigate('/noodle');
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
          <input type="text" name='e_date' id='e_date' onChange={handleChange} value={form.e_date} placeholder='20261217' required/>
        </div>
        <div>
          <button type='submit' className='btn create'>수정하기</button>
        </div>

      </form>
    </section>
  )
}

export default NoodleUpdate