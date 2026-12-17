import React, { useState, useEffect } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router';

function Noodle() {
  const [data,setData] = useState([]);
  const navigation = useNavigate();

  const loadData=()=>{
    axios.get('http://localhost:9070/noodle')
    .then(res=>{
      setData(res.data);
    })
    .catch(err=>console.log(err));
  }

  useEffect(()=>{
    loadData();
  },[])

  const deleteData=(num)=>{
    if(window.confirm('정말 삭제하시겠습니까?')){
      axios.delete(`http://localhost:9070/noodle/${num}`)
      .then(()=>{
        alert('데이터가 성공적으로 삭제되었습니다.');
        loadData();
      })
      .catch(err=>console.log(err))
    }
  }

  return (
    <section>
      <h2>Noodle DB 입력(C), 출력(R), 수정(U), 삭제(D)</h2>  
        <p>MYSQL DB에 있는 자료를 출력(SELECT) 하고, 자료입력(INSERT), 삭제(DELETE), 수정(UPDATE) 실습하기 - CRUD</p>
        <p>*검색기능 : 검색어를 입력 후 '검색'버튼을 클릭하면 검색이 되도록 하고, 'Enter'키를 눌러도 검색이 되도록 함.</p>
        <p>* 초기화 버튼 : '초기화' 버튼 클릭 시 검색임력 박스에 내용이 초기화 되도록 함</p>
        <br/>

        <h3>기능 추가사항</h3>
      <ol>
        <li>1. create 메뉴 : 새로운 페이지로 이동하여 자료 입력할 수 있도록 함.</li>
        <li>2. update 메뉴 : 수정 페이지로 이동하여 자료 수정할 수 있도록 함</li>
        <li>3. delete 메뉴 : 해당 id값에 일치하는 자료삭제 요청(axios.delete)</li>
        <li>4. 삭제 후 목록을 다시 불러오기(자동갱신)</li>
        <li>5. 페이지네이션(Pagination)</li>
        <li>6. 글등록, 삭제시 해당 상태값을 불러와 ConText 표시하기</li>
      </ol>
      <br/>

      <table>
        <caption>Noodle DB 입력/출력/삭제/수정</caption>
        <thead>
          <tr>
            <th>번호</th>
            <th>이름</th>
            <th>회사</th>
            <th>종류</th>
            <th>가격</th>
            <th>유통기한</th>
            <th>작성일</th>
            <th>편집</th>
          </tr>
        </thead>
        <tbody>
            {data.map((item)=>(
              <tr key={item.num}>
                <td>{item.num}</td>
                <td>{item.name}</td>
                <td>{item.company}</td>
                <td>{item.kind}</td>
                <td>{Number(item.price).toLocaleString()}</td>
                <td>{item.e_date}</td>
                <td>{item.reg_date}</td>
                <td>
                  <button className='btn update_btn' onClick={()=>navigation(`/noodle/${item.num}`)}>수정</button>
                  &nbsp;
                  <button className='btn del_btn' onClick={()=>deleteData(item.num)}>삭제</button>
                </td>
              </tr>
            ))}

          </tbody>
      </table>
      <button className='btn create' onClick={()=>navigation('/noodlecreate')}>상품 등록</button>
    </section>
  )
}

export default Noodle