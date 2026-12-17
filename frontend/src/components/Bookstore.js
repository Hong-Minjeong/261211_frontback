import React, { useState, useEffect } from 'react'
import axios from 'axios';
import {useNavigate} from 'react-router';

function Bookstore() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const loadData=()=>{
    axios
    .get('http://localhost:9070/book_store')
    .then(res=>{
      setData(res.data);
    })
    .catch(err=>console.log(err));
  }
  useEffect(()=>{
    loadData();
  },[]);

  const deleteData =(CODE)=>{
    if(window.confirm('정말 삭제하시겠습니까?')){
      axios.delete(`http://localhost:9070/book_store/${CODE}`)
      .then(()=>{
        alert('데이터가 성공적으로 삭제되었습니다.');
        loadData();
      })
      .catch(err=>console.log(err))
    }
  }

  return (
      <section>
        <h2>Bookstore DB 입력(C), 출력(R), 수정(U), 삭제(D)</h2>  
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
        <caption>BOOKS DB 입력/출력/삭제/수정</caption>
        <thead>
          <tr>
            <th>코드</th>
            <th>서점명</th>
            <th>지역1</th>
            <th>지역2</th>
            <th>지역3</th>
            <th>주문개수</th>
            <th>주문자</th>
            <th>주문자 연락처</th>
            <th>편집</th>
          </tr>
        </thead>
        <tbody>
            {/* 백엔드에서 요청하여 json 데이터 형식으로 결과를 받아 map으로 출력 */}
            {data.map((item)=>(
              <tr key={item.CODE}>
                <td>{item.CODE}</td>
                <td>{item.NAME}</td>
                <td>{item.AREA1}</td>
                <td>{item.AREA2}</td>
                <td>{item.AREA3}</td>
                <td>{Number(item.BOOK_CNT).toLocaleString()}</td>
                <td>{item.OWNER_NM}</td>
                <td>{item.TEL_NUM}</td>
                <td>
                  <button className='btn update_btn' onClick={()=>navigate(`/bookstore/${item.CODE}`)}>수정</button>
                  &nbsp;
                  <button className='btn del_btn' onClick={()=>deleteData(item.CODE)}>삭제</button>
                </td>
              </tr>
            ))}

          </tbody>
      </table>

      
      <div className='table_bottom'>
        <button onClick={()=>navigate(`/bookstorecreate`)} className='btn create'>상품등록</button>
      </div>
      </section>
  )
}

export default Bookstore