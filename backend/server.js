const express = require('express'); //익스프레스 기본 라우팅
const app = express(); //익스프레스 객체
const port = 9070;
const bycrypt = require('bcrypt'); //해쉬암호화
const jwt = require('jsonwebtoken'); //인증시 토큰 생성을 위함
const SECRET_KEY = 'test'; //JWT 서명시 사용할 비밀 키 초기값


// 다른 시스템간 통신을 임시 허용(교차출처공유 cors)
const cors = require('cors'); //특정 출처 주소에서~
app.use(cors());
//req.body를 제대로 읽으려면 app.use(cors); 아래에 app.use(express.json());을 추가해야 작동함
app.use(express.json());

// MYSQL DB 정보 설정
const mysql = require('mysql');
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'green'
});

// /접속시 에러가 나는 경우와 설공시 메세지 띄우기
connection.connect((error) => {
  if (error) {
    console.log("mysql 연결 실패 ", error);
    return;
  }
  console.log("mysql 연결 성공");
});

// npm run dev 실행시 콘솔모드에 내용 출력
app.listen(port, () => {
  console.log("listening....")
});

// localhost:9070
// 방법1. app.get
// get조회하기 select ~
app.get('/', (req, res) => {
  res.json('recudsed from backend')
});

// 방법2. 주소창에 localhost:9070/goods
app.get('/goods', (req, res) => {
  connection.query('SELECT * FROM goods', (err, results) => {
    if (err) {
      console.log('쿼리문오류 ', err);
      res.status(500).json({ err: 'DB 쿼리 오류' });
      return;
    }
    // 성공이면
    res.json(results);
  });
});

app.get('/goods/:g_code', (req, res) => {
  const g_code = req.params.g_code;
  connection.query(
    'SELECT * FROM goods WHERE g_code = ?', [g_code], (err, result) => {
      if (err) {
        console.log('조회오류');
        res.status(500).json({ err: '상품조회 실패' });
        return;
      }

      if (result.length == 0) {
        res.status(400).json({ err: '해당 자료가 존재하지 않습니다.' });
        return;
      }
      // 자료 존재시
      res.json(result[0]);
    }
  )
})

app.get('/book_store', (req, res) => {
  connection.query('SELECT * FROM book_store', (err, results) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ err: 'DB 조회 실패' });
    }
    res.json(results);
  });
});

app.get('/bookstore/:CODE', (req, res) => {
  const { CODE } = req.params;
  connection.query(
    'SELECT * FROM book_store WHERE CODE=?', [CODE], (err, results) => {
      if (err) {
        console.log('조회오류');
        res.status(500).json({ err: '상품조회 실패' });
        return;
      }
      if (results.length == 0) {
        res.status(400).json({ err: '해당 자료가 존재하지 않습니다.' });
        return;
      }
      res.json(results[0]);
    }
  )
})


app.get('/fruits', (req, res) => {
  connection.query('SELECT * FROM fruits', (err, results) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ err: 'DB 조회 실패' });
    }
    res.json(results);
  });
});

app.get('/fruits/:num', (req, res) => {
  const { num } = req.params;
  connection.query(
    'SELECT * FROM fruits WHERE num = ?', [num], (err, results) => {
      if (err) {
        console.log('조회오류');
        res.status(500).json({ err: '상품조회 실패' });
        return;
      }
      if (results.length == 0) {
        res.status(400).json({ err: '해당 자료가 존재하지 않습니다.' });
        return;
      }
      res.json(results[0]);
    }
  );
});


app.get('/noodle', (req, res) => {
  connection.query('SELECT * FROM noodle', (err, results) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ err: 'DB 조회 실패' });
    }

    if (results.length == 0) {
      return res.status(404).json({ err: '해당자료가 존재하지 않습니다.' });
    }
    res.json(results);
  });
});

app.get('/noodle/:num',(req,res)=>{
  const {num}= req.params;
  connection.query(
    "SELECT * FROM noodle WHERE num=?",[num],(err,results)=>{
      if (err) {
        console.log('조회오류');
        res.status(500).json({ err: '상품조회 실패' });
        return;
      }
      if (results.length == 0) {
        res.status(400).json({ err: '해당 자료가 존재하지 않습니다.' });
        return;
      }
      res.json(results[0]);
    }
  )
})

//POST - 입력하기 INSERT INTO
//goods 상품 등록하기
app.post('/goods', (req, res) => {
  // 값을 받아올땐 body, 
  const { g_code, g_name, g_cost } = req.body;

  // 유효성 검사
  if (!g_code || !g_name || g_cost === undefined || g_cost === '') {
    return res.status(400).json({ err: "필수 항목이 누락되었습니다. 다시 확인하세요." });
  }

  connection.query(
    'INSERT INTO goods (g_code,g_name,g_cost) VALUES (?,?,?)', [g_code, g_name, g_cost],
    (err, result) => {
      if (err) {
        console.log('DB 입력 실패 : ', err);
        return res.status(500).json({ err: '상품등록 실패' });
      }
      res.json({ success: true, insertId: result.insertId });
    }
  )
})

app.post('/book_store', (req, res) => {
  const { NAME, AREA1, AREA2, AREA3, BOOK_CNT, OWNER_NM, TEL_NUM } = req.body;

  if (!NAME || !AREA1 || !AREA2 || !AREA3 || !BOOK_CNT || !OWNER_NM || !TEL_NUM) {
    return res.status(400).json({ err: "필수 항목이 누락되었습니다. 다시 확인하세요." });
  }

  connection.query(
    'INSERT INTO book_store (NAME,AREA1,AREA2,AREA3,BOOK_CNT,OWNER_NM,TEL_NUM) VALUES (?,?,?,?,?,?,?)', [NAME, AREA1, AREA2, AREA3, BOOK_CNT, OWNER_NM, TEL_NUM], (err, result) => {
      if (err) {
        console.log("DB 입력 실패: ", err);
        res.status(500).json({ err: '상품등록 실패' });
        return;
      }
      res.json({ success: true, insertId: result.insertId })
    }
  )
})

app.post('/fruits', (req, res) => {
  const { name, price, color, country } = req.body;

  if (!name || price === '' || !color || !country) {
    return res.status(400).json({ err: "필수 항목이 누락되었습니다. 다시 확인하세요." });
  }

  connection.query(
    'INSERT INTO fruits (name,price,color,country) VALUES (?,?,?,?)', [name, price, color, country], (err, result) => {
      if (err) {
        console.log("DB입력 실패: ", err);
        res.status(500).json({ err: '상품 등록 실패' });
        return;
      }
      res.json({ success: true, insertId: result.insertId })
    }
  )
})

app.post('/noodle', (req, res) => {
  const { name, company, kind, price, e_date } = req.body;

  if (!name || !company || !kind || price === '' || !e_date) {
    return res.status(400).json({ err: "필수 항목이 누락되었습니다. 다시 확인하세요." });
  }

  connection.query(
    'INSERT INTO noodle(name,company,kind,price,e_date) VALUES (?,?,?,?,?)', [name, company, kind, price, e_date], (err, results) => {
      if (err) {
        console.log("DB입력 실패: ", err);
        res.status(500).json({ err: '상품 등록 실패' });
        return;
      }
      res.json({ success: true, insertId: results.insertId })
    }
  )
})

app.post('/register', async(req,res)=>{
  const {username,password} = req.body;

  const hash = await bycrypt.hash(password,10);

  //db에 데이터입력을 위한 
  connection.query(
    'INSERT INTO users (username,password) VALUES(?,?)',[username,hash],(err,result)=>{
      if(err){
        if(err.code == "ER_DUP_ENTRY"){
          return res.status(400).json({error: '이미 존재하는 아이디입니다.'});
        }
        return res.status(500).json({error:"회원가입 실패"});
      }
      res.json({success:true});
    }
  )
})


// 로그인 처리
app.post('/login', (req,res)=>{
  const {username,password} = req.body;
  connection.query(
    "SELECT * FROM users where username = ?",[username],async(err,result)=>{
      if(err||result.length===0){
        return res.status(401).json({error:'아이디 또는 비밀번호가 틀렸습니다.'});
      }
      const user= result[0];

      // 사용자가 입력한 pw와 db에 있는 pw 비교
      const isMatch = await bycrypt.compare(password,user.password);

      if(!isMatch){
        return res.status(401).json({error:'아이디 또는 비밀번호가 틀렸습니다.'});
      }

      // 위 과정에서 id와 pw가 일치하면 토큰 생성(1시간)
      const token = jwt.sign({id:user.id, username:username},SECRET_KEY,{expiresIn:'1h'});

      // 토큰발급
      res.json({token});
    })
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
        return res.status(500).json({ err: '상품 삭제 실패' });
      }
      if (result.affectedRows === 0) {
        return res.status(404).json({ err: '해당 데이터 없음' });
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
        return res.status(500).json({ err: '상품 삭제 실패' });
      }
      res.json({ success: true });
    }
  );
});

app.delete('/fruits/:num', (req, res) => {
  const { num } = req.params;
  connection.query(
    'DELETE FROM fruits WHERE num=?', [num],
    (err) => {
      if (err) {
        console.log('삭제오류:', err);
        return res.status(500).json({ err: '상품 삭제 실패' });
      }
      res.json({ success: true });
    }
  )
})

app.delete('/noodle/:num', (req, res) => {
  const { num } = req.params;
  connection.query(
    'DELETE FROM noodle WHERE num=?', [num],
    (err) => {
      if (err) {
        console.log('삭제오류:', err);
        return res.status(500).json({ err: '상품 삭제 실패' });
      }
      res.json({ success: true });
    }
  )
})

//PUT - 수정하기 UPDATE SET
// app.put
app.put('/goods/:g_code', (req, res) => {
  //url 주소 뒤에 붙는 파라미터값으로 가져오고
  const g_code = req.params.g_code;
  const { g_name, g_cost } = req.body;

  // 유효성 검사
  if (!g_name || g_cost === undefined || g_cost === '') {
    return res.status(400).json({ err: "필수 항목이 누락되었습니다. 다시 확인하세요." })
  }

  connection.query(
    'UPDATE goods SET g_name=?, g_cost=? WHERE g_code=?', [g_name, g_cost, g_code], (err, result) => {
      if (err) {
        console.log('수정 오류: ', err);
        res.status(500).json({ err: '상품수정 실패' });
        return;
      }
      res.json({ success: true });
    }
  )
})

// app.put
app.put('/bookstore/:CODE', (req, res) => {
  //url 주소 뒤에 붙는 파라미터값으로 가져오고
  const CODE = req.params.CODE;
  const { NAME, AREA1, AREA2, AREA3, BOOK_CNT, OWNER_NM, TEL_NUM } = req.body;

  // 유효성 검사
  if (!NAME || !AREA1 || !AREA2 || !AREA3 || BOOK_CNT === '' || BOOK_CNT == null || !OWNER_NM || !TEL_NUM) {
    return res.status(400).json({ err: "필수 항목이 누락되었습니다. 다시 확인하세요." })
  }

  connection.query(
    'UPDATE book_store SET NAME=?,AREA1=?,AREA2=?,AREA3=?,BOOK_CNT=?,OWNER_NM=?,TEL_NUM=? WHERE CODE=?', [NAME, AREA1, AREA2, AREA3, BOOK_CNT, OWNER_NM, TEL_NUM, CODE], (err, result) => {
      if (err) {
        console.log('수정 오류: ', err);
        res.status(500).json({ err: '상품수정 실패' });
        return;
      }
      res.json({ success: true });
    }
  );
});

app.put('/fruits/:num', (req, res) => {
  const num = req.params.num;
  const { name, price, color, country } = req.body;

  if (!name || price === '' || !color || !country) {
    return res.status(400).json({ err: "필수 항목이 누락되었습니다. 다시 확인하세요." })
  }

  connection.query(
    'UPDATE fruits SET name=?, price=?,color=?,country=? where num=?', [name, price, color, country, num], (err, result) => {
      if (err) {
        console.log('수정 오류: ', err);
        res.status(500).json({ err: '상품 수정 실패' });
        return;
      }
      res.json({ success: true })
    }
  );
});

app.put('/noodle/:num',(req,res)=>{
  const {num} =req.params;
  const {name,company,kind,price,e_date}= req.body;

  if (!name || price === '' || !kind || !company|| !e_date) {
    return res.status(400).json({ err: "필수 항목이 누락되었습니다. 다시 확인하세요." })
  }

  connection.query(
    'UPDATE noodle SET name=?,company=?,kind=?,price=?,e_date=? where num=?',[name,company,kind,price,e_date,num],(err,results)=>{
      if (err) {
        console.log('수정 오류: ', err);
        res.status(500).json({ err: '상품 수정 실패' });
        return;
      }
      res.json({ success: true })
    }
  )
})