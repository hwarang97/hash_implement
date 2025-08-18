import { describe, test, expect } from 'vitest';
import { HashMap } from './hash.js';


describe('HashMap', () => {

    test('해시 충돌 발생시, 새로운 노드를 추가하여 연결하는지 확인', () => {
        // 의도적으로 충돌을 만들기 위한 모의 해시 함수
        const mockHash = (key, bucketSize) => 5;

        const hashMap = new HashMap(101, mockHash);

        hashMap.set('apple', 10);
        hashMap.set('pear', 5);

        expect(hashMap.get('apple')).toBe(10);
        expect(hashMap.get('pear')).toBe(5);
    })

    test('같은 버킷에 저장된 노드 중 일부를 제대로 삭제하는지 확인', () => {
        const mockHash = (key, bucketSize) => 5;

        const hashMap = new HashMap(101, mockHash);

        hashMap.set('apple', 10);
        hashMap.set('banana', 7);
        hashMap.set('pear', 5);

        expect(hashMap.delete('banana')).toBe(true)

        expect(hashMap.get('apple')).toBe(10);
        expect(hashMap.get('banana')).toBe(null);
        expect(hashMap.get('pear')).toBe(5);
    })
}) 
