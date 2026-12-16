import React, { useState, useEffect } from 'react'
import axios from 'axios';
import { useNavigate, useParams } from 'react-router';


function GoodsUpdate() {

  //백엔드에서 받아온 파라미터값
  const { g_code } = useParams();
  const [form, setForm] = useState({
    g_code: '',
    g_name: '',
    g_cost: ''
  });

  const navigate = useNavigate();

  // 사용자가 선택한 데이터를 백엔드에서 가져와 입력
  useEffect(() => {
    axios.get(`http://localhost:9070/goods/${g_code}`)
      .then(
        res => {
          console.log('서버 응답 값 : ', res.data);
          if (Array.isArray(res.data)) {
            setForm(res.data[0])
          } else {
            setForm(res.data);
          }
        }
      )
      .catch(err => console.log(err))
  },[g_code]);


  // 사용자가 입력폼에 입력시 저장되는 함수
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form, //기존 배열값에 이어 데이터 추가
      [name]:value
    });
  }

  // 사용자가 수정하기 버튼을 누르면 전송
  const handleSubmit = (e) => {
    e.preventDefault();

    axios.put(`http://localhost:9070/goods/${g_code}`,{g_name:form.g_name, g_cost:form.g_cost})
    .then(()=>{
      alert('상품 수정이 완료되었습니다.');
      navigate('/goods');
    })
    .catch(err=>console.log(err))
  }

  return (
    <>
      {/* handleChange : 사용자가 입력할떄 발생되는 이벤트. 실행시에 각 value값을 담게 해줌 */}
      <section>
        <h2>Goods 데이터 수정 페이지</h2>
        <form name="상품수정" onSubmit={handleSubmit}>
          <p>
            <label htmlFor="g_code">상품코드: </label>
            <input type="text" name='g_code' id='g_code' value={form.g_code} readOnly />
          </p>
          <p>
            <label htmlFor="g_name">상품명: </label>
            <input type="text" name='g_name' id='g_name' value={form.g_name} onChange={handleChange} required />
          </p>
          <p>
            <label htmlFor="g_cost">가격정보: </label>
            <input type="number" id='g_cost' name='g_cost' value={form.g_cost} onChange={handleChange} required />
          </p>
          <p><button type='submit' className='btn update'>수정하기</button></p>
        </form>

      </section>
    </>
  )
}

export default GoodsUpdate