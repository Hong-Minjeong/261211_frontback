import React, {useState, useEffect} from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router';

// useNavigate : 사용자가 주소 입력해도 들어올 수 있게?

function Goods() {
  // json 데이터 값, url 주소값 변수
  const [data, setData] = useState([]);
  const navigate = useNavigate(); //url 주소를 가져오기 위함

  // 1. 상품 리스트 조회하기(출력)
  const loadData=()=>{
    axios.get('http://localhost:9070/goods')
    .then(res=>{
      setData(res.data);
      console.log(res.data);
    })
    .catch(err=>console.log(err));
  }

  useEffect(()=>{
    loadData();
  },[]);

  // 삭제를 위한 함수
  //매개변수로 g_code값을 받는다.
  const deleteData=(g_code)=>{
    if(window.confirm('정말 삭제하시겠습니까?')){
      axios.delete(`http://localhost:9070/goods/${g_code}`)
      .then(()=>{
        alert('데이터가 성공적으로 삭제되었습니다.');
        loadData(); //데이터 삭제가 이루어지면 목록을 다시 갱신
      })
      .catch( err=>console.log(err))
    }
  }


  return (
    <section>
      <h2>1. Goods DB 입력(C), 출력(R), 수정(U), 삭제(D)</h2>
      <p>MySQL DB에 있는 자료를 출력(SELECT)하고, 자료입력(INSERT), 삭제(DELETE), 수정(UPDATE) 실습하기 - C, R, U, D</p>
      <br></br>

      <h3>기능 추가사항</h3>
      <ol>
        <li>1. create 메뉴 : 새로운 페이지로 이동하여 자료 입력할 수 있도록 함.</li>
        <li>2. update 메뉴 : 수정 페이지로 이동하여 자료 수정할 수 있도록 함</li>
        <li>3. delete 메뉴 : 해당 id값에 일치하는 자료삭제 요청(axios.delete)</li>
        <li>4. 삭제 후 목록을 다시 불러오기(자동갱신)</li>
        <li>5. 페이지네이션(Pagination)</li>
        <li>6. 글등록, 삭제시 해당 상태값을 불러와 ConText 표시하기</li>
      </ol>

<br></br>
      <table className='data_list'>
        <thead>
          <tr>
            <th>코드번호</th>
            <th>상품명</th>
            <th>상품가격</th>
            <th>편집</th>
          </tr>
        </thead>
        <tbody>
          {/* map 함수로 데이터 출력 */}
          {data.map((item)=>(
            <tr key={item.g_code}>
              <td>{item.g_code}</td>
              <td>{item.g_name}</td>
              <td>{Number(item.g_cost).toLocaleString()}</td>
              
                <td>
                  <button className='btn update_btn' onClick={()=>navigate(`/goods/${item.g_code}`)}>수정</button>
                  &nbsp;
                  <button className='btn del_btn' onClick={()=>deleteData(item.g_code)}>삭제</button>
                </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div>
        <button onClick={()=>navigate(`/goodscreate`)} className='btn create'>상품등록</button>
      </div>
    </section>
  )
}

export default Goods