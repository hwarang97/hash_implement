# JavaScript로 직접 구현하는 HashMap

## 📖 프로젝트 소개

라이브러리에서만 사용하던 `HashMap`의 내부 동작 원리를 깊이 이해하기 위해, JavaScript를 이용해 직접 해시맵을 구현하는 프로젝트입니다. ECMAScript의 공식 Map Spec을 참고하여 핵심 기능을 구현했으며, TDD(Test-Driven Development) 접근 방식을 통해 코드의 안정성을 확보하고자 노력했습니다.

---

## ✨ 주요 기능 (Features)

- **`set(key, value)`**: 키-값 쌍을 추가하거나 업데이트합니다.
- **`get(key)`**: 키를 이용해 값을 조회합니다.
- **`delete(key)`**: 키를 이용해 값을 삭제합니다.
- **`size()`**: 저장된 데이터의 총개수를 반환합니다.
- **해시 함수 주입**: 생성자를 통해 커스텀 해시 함수를 주입하여 유연성과 테스트 용이성을 높였습니다.

---

## 🛠️ 데이터 구조 (Data Structure)

해시 충돌(Hash Collision) 해결 전략으로 **분리 연결법(Separate Chaining)**을 채택했습니다.

- **`HashMap` 클래스**: `buckets` 배열과 `count`를 내부 속성으로 가지며, 데이터 관리를 위한 메서드들을 캡슐화합니다.
- **`buckets` 배열**: 해시 테이블의 본체 역할을 하는 1차원 배열입니다. 각 인덱스(버킷)는 연결 리스트의 시작점을 가리킵니다.
- **`Node` 클래스**: `{ key, value, next }` 구조를 가지며, 실제 데이터와 다음 노드에 대한 참조를 저장하는 연결 리스트의 요소입니다.

```js
// Node 클래스
class Node {
    constructor(key, value, next = null) {
        this.key = key;
        this.value = value;
        this.next = next;
    }
}

// HashMap 기본 구조
class HashMap {
    #buckets;
    #count;
    #hash;

    constructor(bucketSize = 101, hashFunction = defaultHash) {
        // ...
    }
}
```

### 내부 구조 시각화
```bash
+-----+
|  0  | -> null  (0번 버킷은 비어있음)
+-----+
|  1  | -> Node("apple", "사과") -> Node("avocado", "아보카도") -> null
+-----+
|  2  | -> Node("banana", "바나나") -> null
+-----+
```

🚀 API 명세 (API Specification)
<details>
<summary><strong>set(key, value)</strong></summary>

- 설명: 새로운 key-value 쌍을 추가하거나, key가 이미 존재하면 value를 업데이트합니다.
- 입력: (key: string, value: string)
- 출력: void
- 로직:
  - key를 해싱하여 버킷 인덱스를 계산합니다.
  - 해당 버킷을 순회하며 key가 일치하는 노드를 찾습니다.
  - 일치하는 노드가 있으면 값을 업데이트합니다.
  - 일치하는 노드가 없으면 연결 리스트의 끝에 새로운 노드를 추가하고 count를 1 증가시킵니다.

</details>

<details>
<summary><strong>get(key)</strong></summary>

- 설명: key에 해당하는 value를 찾아 반환합니다.
- 입력: (key: string)
- 출력: string 또는 null
- 로직:
  - key를 해싱하여 버킷 인덱스를 계산합니다.
  - 해당 버킷을 순회하며 key가 일치하는 노드를 찾습니다.
  - 노드를 찾으면 value를 반환하고, 찾지 못하면 null을 반환합니다.

</details>

<details>
<summary><strong>delete(key)</strong></summary>

- 설명: key에 해당하는 노드를 삭제하고 성공 여부를 반환합니다.
- 입력: (key: string)
- 출력: boolean
- 로직:
  - key를 해싱하여 버킷 인덱스를 계산합니다.
  - 해당 버킷을 순회하며 key가 일치하는 노드를 찾습니다.
  - 노드를 찾으면 연결 리스트에서 해당 노드를 제거하고 count를 1 감소시킨 후 true를 반환합니다. 
  - 노드를 찾지 못하면 false를 반환합니다.

</details>

<details>
<summary><strong>size()</strong></summary>

- 설명: 해시맵에 저장된 아이템의 총개수를 반환합니다.
- 입력: void
- 출력: number
- 로직: 내부 count 변수를 즉시 반환하여 O(1) 시간 복잡도를 보장합니다.

</details>

## 💬 개발 과정 및 학습 내용
테스트를 통한 버그 수정
set과 delete 메서드 구현 중 연결 리스트의 참조와 관련된 버그를 발견했습니다. 버그를 수정하기 전에, 해당 버그 상황을 재현하는 유닛 테스트를 vitest로 먼저 작성했습니다.
의도적으로 해시 충돌을 유발하는 모의(mock) 해시 함수를 HashMap에 주입하여, 복잡한 충돌 상황을 100% 제어하며 테스트를 진행했습니다.

// 예시: 중간 노드 삭제 테스트
```js
test('같은 버킷에 저장된 노드 중 일부를 제대로 삭제하는지 확인', () => {
    // 항상 5번 인덱스를 반환하는 모의 해시 함수
    const mockHash = (key, bucketSize) => 5;
    const hashMap = new HashMap(101, mockHash);

    hashMap.set('apple', 10);
    hashMap.set('banana', 7);
    hashMap.set('pear', 5);

    expect(hashMap.delete('banana')).toBe(true);
    expect(hashMap.get('banana')).toBe(null);
    expect(hashMap.get('pear')).toBe(5); // 'banana' 뒤의 노드 연결이 유지되는지 확인
});
```

## 🌱 향후 계획 (Future Work)
- [ ] clear, has, keys, values 메서드 구현
- [ ] 동적 확장(Dynamic Resizing) 기능 구현: Load Factor를 기준으로 버킷 크기를 자동으로 조절하여 성능 최적화
- [ ] 성능 측정 기준 확
