// 문제: 같은 숫자는 싫어 (프로그래머스 Lv1)
// 링크: https://school.programmers.co.kr/learn/courses/30/lessons/12906
// 푼 날짜: 2026-12-16

function solution(arr) {
    const answer = arr.filter((n, i) => {
        return n !== arr[i - 1];
    })
    return answer;
}
