// 주제: 바닐라 API 목록 ① 로딩·에러·성공
// 날짜: 2026-12-21
const API_URL = 'https://jsonplaceholder.typicode.com/posts';
const app = document.querySelector('#app');

let posts = [];
let isLoading = false;
let error = null;

// 함수 1: 화면 그리기 (지금까지 만든 것)
function render() {
  if(isLoading){
    return app.innerHTML = '<p>불러오는중...</p>'
  }
  if(error){
    app.innerHTML = `
    <p>불러오기가 실패했습니다. 다시 시도해주세요</p>
    <button id="retry">다시시도</button>
    `
    document.querySelector('#retry').addEventListener('click', loadPosts);
    return;
  }
  const first20 = posts.slice(0, 20);
  const items = first20.map((item)=>{
    return `<li>${item.title}</li>`
  })
  const html = items.join("");
  app.innerHTML = `<ul>${html}</ul>`;
}

// 함수 2: 데이터 가져오기 (이제 만들 것)
async function loadPosts() {
  isLoading = true;
  error = null;
  render();

  try{
    const res = await fetch(API_URL);
    if(!res.ok){
      throw new Error('에러')
    }
    posts = await res.json();
  }catch(e){
    error = e.message;
  }finally{
    isLoading = false;
    render();
  }

}

// 맨 아래: 페이지가 열리면 한 번 실행
loadPosts();
