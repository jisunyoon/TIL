// 주제: 배열 메서드 (map · filter · find · reduce) + debugger 걸어보기
// 날짜: 2026-11-30
const row = [
{ id: 1, name: "키보드", category: "전자기기", price: 45000, inStock: true },
{ id: 2, name: "마우스", category: "전자기기", price: 55000, inStock: false },
{ id: 3, name: "사과", category: "식료품", price: 55000, inStock: true },
{ id: 4, name: "오렌지", category: "식료품", price: 55000, inStock: false }
]

// map: 모든 요소를 바꿔서 새로운 배열을 만든다
// - 결과 배열의 길이는 원본과 항상 같다
// - 원본 배열은 바뀌지 않는다
const mapList = row.map( (r) => r.name);
// → ["키보드", "마우스", "사과", "오렌지"]
const mapList2 = row.map( (r) =>[r.name, r.price]);
// → [["키보드", 45000], ["마우스", 55000], ["사과", 55000], ["오렌지", 55000]]

// filter: 조건에 맞는 요소만 골라서 새로운 배열을 만든다
// - 콜백이 true를 돌려준 요소만 남는다
// - 맞는 게 없으면 빈 배열 []
const filterList = row.filter((r) => r.category === '전자기기')
// → [{ 키보드 객체 }, { 마우스 객체 }]

// filter + map: 먼저 고르고(filter) 그다음 바꾼다(map)
// - 둘 다 배열을 돌려주니까 이어서 쓸 수 있다 (메서드 체이닝)
const Collabo = row.filter((r) => r.category === '전자기기').map((r) => [r.name, r.price])
// → [["키보드", 45000], ["마우스", 55000]]

// find: 조건에 맞는 첫 번째 요소 하나만 찾는다
// - 배열이 아니라 요소(객체) 하나를 돌려준다
// - 찾으면 거기서 멈추고, 없으면 undefined
const findList = row.find((r) => r.price < 55000);
// → { id: 1, name: "키보드", ... }

// reduce: 배열을 돌면서 값을 하나로 합친다
// - acc(누적값)에 이전 결과가 쌓이고, n은 지금 요소
// - 두 번째 인자 0은 acc의 시작값
// - 합계뿐 아니라 객체, 배열 등 무엇이든 만들 수 있다
const reduceList = row.reduce((acc,n) => acc + n.price, 0);
// → 0 + 45000 + 55000 + 55000 + 55000 = 210000
