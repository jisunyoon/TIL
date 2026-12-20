// 주제: Promise와 async/await, fetch 기초
// 날짜: 2026-12-17
// 연습용 API: https://jsonplaceholder.typicode.com

// ─────────────────────────────────────────
// 0. 실행 순서 예상하기
// ─────────────────────────────────────────
// 실행 전에 콘솔에 찍힐 순서를 먼저 적어봐.
// 내 예상: 1 -> 4 -> 3 -> 2
// 실제 결과: 1 -> 4 -> 3 -> 2
// 왜 그런지:
// 1, 4는 그 자리에서 바로 실행되는 동기 코드라 먼저 찍힌다.
// setTimeout과 Promise.then의 콜백은 비동기라 대기 줄에 등록만 된다.
// 동기 코드가 끝나면 우선순위가 높은 마이크로태스크 큐(Promise → 3)를 먼저 비우고,
// 그다음 태스크 큐(setTimeout → 2)를 실행한다.

console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');


// ─────────────────────────────────────────
// fetch 기본
// ─────────────────────────────────────────
async function getUsers() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!res.ok) throw new Error('상태 코드 ' + res.status);
    const users = await res.json();
    console.log(users);

    // 1. users에서 이름(name)과 이메일(email)만 뽑아서 console.table로 찍어보기
    const newTable = users.map((user) => {
      return {
        name: user.name,
        email: user.email
      };
    })

    console.table(newTable);
  } catch (err) {
    console.error('실패:', err.message);
  }
}
getUsers();


// ─────────────────────────────────────────
// 2. URL을 /userss로 일부러 틀려보기
// ─────────────────────────────────────────
// 위 getUsers의 URL을 /userss로 바꾸고 다시 실행
// - catch로 넘어가는가? → O, 콘솔에 "실패: 상태 코드 404"
// - Network 탭에 404가 찍히는가? → O, userss 요청이 404 (빨간색)
// 메모:
// - 404 Not Found: 서버 접속은 됐지만, 서버 안에 /userss라는 자원이 없다는 응답
// - 404여도 서버는 "응답"을 해준 것 (통신 자체는 성공)
// - if (!res.ok) 줄을 주석 처리하면? → catch로 가긴 하지만 "users.map is not a function"
//   콘솔: GET .../userss 404 (Not Found) → {} → 실패: users.map is not a function
//   fetch는 404/500이어도 에러를 던지지 않는다 (응답을 받으면 성공 취급)
//   fetch가 reject되는 건 네트워크 끊김처럼 응답 자체를 못 받았을 때뿐
//   → 코드가 그대로 진행돼서 res.json()이 {}를 받고, map에서 엉뚱한 에러가 남
//   → res.ok(상태 코드 200~299면 true)를 직접 확인하고 throw 해줘야
//     문제가 생긴 그 자리에서 진짜 원인(상태 코드)을 알 수 있다


// ─────────────────────────────────────────
// 3. await를 빼면?
// ─────────────────────────────────────────
// res.json() 앞의 await를 빼고 실행해서 users에 뭐가 찍히는지 확인
// 결과: console.log(users) → Promise {<pending>}, 그다음 "실패: users.map is not a function"
// Promise {<pending>}가 왜 나오는지 내 말로 설명:
// await는 데이터를 다 받을 때까지 기다렸다가 결과를 꺼내준다.
// await가 없으면 기다리지 않고 아직 비어 있는 Promise(상자)를 바로 넘겨준다.
// 그래서 console.log에 Promise {<pending>}이 찍히고,
// users가 배열이 아니라 Promise라서 users.map is not a function 에러가 난다.
// (빈 배열 []였다면 map이 있어서 에러가 안 났을 것)
// 참고: 크롬 콘솔에서 펼쳐보면 fulfilled로 보일 수 있음 → 찍는 순간엔 pending, 펼칠 땐 현재 상태를 보여주기 때문


// ─────────────────────────────────────────
// 4. Promise.all로 /users와 /posts 동시에 받기
// ─────────────────────────────────────────
async function getUsersAndPosts() {
  try{
    const [usersRes, postsRes] = await Promise.all([
      fetch('https://jsonplaceholder.typicode.com/users'),
      fetch('https://jsonplaceholder.typicode.com/posts'),
    ])
    if (!usersRes.ok) throw new Error('users 상태 코드 ' + usersRes.status);
    if (!postsRes.ok) throw new Error('posts 상태 코드 ' + postsRes.status);
    const [users,posts] = await Promise.all([
      usersRes.json(),
      postsRes.json()
    ])
    console.table(users);
    console.table(posts);
  }catch (err) {
    console.error('실패:', err.message);
  }
}
getUsersAndPosts();
