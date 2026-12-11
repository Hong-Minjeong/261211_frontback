
// 기본 설정
const express = require('express'); //기본 라우팅, 무조건 써줘야함
const app = express(); //기본라우팅
const port = 9070; //포트번호 설정

// 다른 시스템간 통신을 임시 허용(교차출처공유)
const cors = require('cors'); //특정출처주소에서 요청한 내용을 허용하기 위함
app.use(cors());

// mysql db 정보 설정하기
const mysql = require('mysql'); //sql 변수
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'green'
});

// 만약 db접속시 에러가 나는 경우와 접속 성공시 메세지 띄우기
connection.connect((err) => {
  if (err) {
    console.log("MySQL DB연결 실패: ", err);
    return;
  }
  console.log("MySQL DB연결 성공");
});

// npm run dev 명령어 실행시 콘솔모드에 내용 출력하기
app.listen(port, () => {
  console.log('Listning...');
});

// localhost:9070
//방법1 app
//GET - 조회하기 SELECT
// app.get
// app.get('/',(req,res)=>{
//   // 특정 경로로 요청된 정보를 처리
//   res.json('Excused from Backend!1231212');
// })

// 방법2 주소창에 http://localhost:9070/goods
//sql 쿼리문을 작성하여 데이터를 조회한 후 위 주소로 데이터 출력 확인
app.get('/goods', (req, res) => {
  connection.query("SELECT * FROM goods", (err, results) => {
    if (err) {
      console.log('쿼리문 오류: ', err);
      res.status(500).json({ error: 'DB 쿼리 오류' });
      return;
    }
    res.json(results);
  });
});

//POST - 입력하기 INSERT INTO
// app.post

//DELETE - 삭제하기 DELETE FROM
// app.delete

//PUT - 수정하기 UPDATE SET
// app.put