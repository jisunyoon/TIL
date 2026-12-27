// 문제: K번째수 (프로그래머스 Lv1)
// 링크: https://school.programmers.co.kr/learn/courses/30/lessons/42748
// 푼 날짜: 2026-12-24

function solution(array, commands) {
    const answer = [];

    for (const command of commands) {
        const [i, j, k] = command;

        const cut = array.slice(i - 1, j);
        cut.sort((a, b) => a - b);
        answer.push(cut[k - 1]);
    }

    return answer;
}

// 포인트
// - 문제는 1번째부터 세고 배열 인덱스는 0부터 → 시작은 i - 1, k번째는 k - 1
// - slice(start, end)는 end 직전까지 자름 → j번째까지 자르려면 slice(i - 1, j)
// - slice는 새 배열을 만들어서 원본 array가 바뀌지 않음 (다음 command에도 원본 그대로 사용)
// - sort()는 기본이 문자열 비교 → 숫자 정렬은 (a, b) => a - b
