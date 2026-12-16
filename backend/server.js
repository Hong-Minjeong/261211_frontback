const express = require('express'); //익스프레스 기본 라우팅
const app = express(); //익스프레스 객체
const port = 9070 ;

// 다른 시스템간 통신을 임시 허용(교차출처공유 cors)
const cors = require('cors'); //특정 출처 주소에서~
app.use(cors());
app.use(express.json());

// MYSQL DB 정보 설정
const mysql = require('mysql');
const connection = mysql.createConnection({
  host :'localhost',
  user:'root',
  password:'',
  database:'green'
});

// /접속시 에러가 나는 경우와 설공시 메세지 띄우기
connection.connect((error)=>{
  if(error){
    console.log("mysql 연결 실패 ", error);
    return;
  }
  console.log("mysql 연결 성공");
});

// npm run dev 실행시 콘솔모드에 내용 출력
app.listen(port,()=>{
  console.log("listening....")
});

// localhost:9070
// 방법1. app.get
// get조회하기 select ~
app.get('/',(req,res)=>{
  res.json('recudsed from backend')
});

// 방법2. 주소창에 localhost:9070/goods
app.get('/goods',(req,res)=>{
  connection.query('SELECT * FROM goods', (err,results)=>{
    if(err){
      console.log('쿼리문오류 ', err);
      res.status(500).json({err:'DB 쿼리 오류'});
      return;
    }
    // 성공이면
    res.json(results);
  });
});

app.get('/book_store', (req, res) => {
  connection.query('SELECT * FROM book_store', (err, results) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: 'DB 조회 실패' });
    }
    res.json(results);
  });
});


app.get('/fruits', (req, res) => {
  connection.query('SELECT * FROM fruits', (err, results) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: 'DB 조회 실패' });
    }
    res.json(results);
  });
});


app.get('/noodle', (req, res) => {
  connection.query('SELECT * FROM noodle', (err, results) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: 'DB 조회 실패' });
    }
    res.json(results);
  });
});

//POST - 입력하기 INSERT INTO
//goods 상품 등록하기
app.post('/goods',(req,res)=>{
  // 값을 받아올땐 body
  const {g_code, g_name,g_cost}= req.body;

  // 유효성 검사
  if(!g_code||!g_name||g_cost === undefined || g_cost === ''){
    return res.status(400).json({err:"필수 항목이 누락되었습니다. 다시 확인하세요."})
  }

  connection.query(
    'INSERT INTO goods (g_code,g_name,g_cost) VALUES (?,?,?)',[g_code,g_name,g_cost],
    (err,result) =>{
      if (err) {
        console.log('DB 입력 실패 : ', err);
        return res.status(500).json({ error: '상품등록 실패' });
      }
      res.json({ success: true, insertId:result.indertId });
    }

  )
})

//DELETE - 삭제하기 DELETE FROM
// goods 상품삭제하기
app.delete('/goods/:g_code', (req, res) => {
  // 받은 코드값을 저장
  const g_code = req.params.g_code;

  connection.query(
    //? : 사용자가 입력한 코드값 
    'DELETE FROM goods WHERE g_code = ?',
    [g_code],
    (err, result) => {
      if (err) {
        console.log('삭제오류 : ', err);
        return res.status(500).json({ error: '상품 삭제 실패' });
      }
      if (result.affectedRows === 0) {
        return res.status(404).json({ error: '해당 데이터 없음' });
      }
      res.json({ success: true });
    }
  );
});

app.delete('/book_store/:CODE', (req, res) => {
  // 받은 코드값을 저장
  const CODE = req.params.CODE;
  connection.query(
    //? : 사용자가 입력한 코드값 
    'DELETE FROM book_store WHERE CODE = ?',
    [CODE],
    (err) => {
      if (err) {
        console.log('삭제오류 : ', err);
        return res.status(500).json({ error: '상품 삭제 실패' });
      }
      res.json({ success: true });
    }
  );
});

app.delete('/fruits/:num', (req,res)=>{
  const {num} = req.params;
  connection.query(
    'DELETE FROM fruits WHERE num=?',[num],
    (err)=>{
      if(err){
        console.log('삭제오류:', err);
        return res.status(500).json({error:'상품 삭제 실패'});
      }
      res.json({success:true});
    }
  )
})

app.delete('/noodle/:num', (req,res)=>{
  const {num} = req.params;
  connection.query(
    'DELETE FROM noodle WHERE num=?',[num],
    (err)=>{
      if(err){
        console.log('삭제오류:', err);
        return res.status(500).json({error:'상품 삭제 실패'});
      }
      res.json({success:true});
    }
  )
})

//PUT - 수정하기 UPDATE SET
// app.put