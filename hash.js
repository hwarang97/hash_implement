function defaultHash(key, primeNumber = 31, bucketSize= 101) {
    let hashCode = 0;
    for (let i = 0; i < key.length; i++) {
        hashCode += primeNumber**i + key.charCodeAt(i)
    }
    return hashCode % bucketSize;
}

class Node {
    constructor(key, value, next = null) {
        this.key = key;
        this.value = value;
        this.next = next;
    }
}

class HashMap {

    #bucketSize;
    #buckets;
    #count;

    constructor(bucketSize = 101, hashFunction = defaultHash) {
        this.#bucketSize = bucketSize;
        this.#buckets = new Array(this.#bucketSize).fill(null);
        this.#count = 0;

        this._hash = (key) => hashFunction(key, this.#bucketSize);
    }

    set(key, value) {
        const bucketIndex = this._hash(key);
        let node = this.#buckets[bucketIndex];
        let lastNode = null;
    
        // 버킷이 비어있을 경우
        if (node == null) {
            this.#buckets[bucketIndex] = new Node(key, value);
            this.#count += 1;
            return;
        } 

        // key 값을 갖는 노드 탐색        
        while (node != null) {
            if (node.key == key) {
                node.value = value;
                return;
            }
            lastNode = node;
            node = node.next;
        }

        // key 값을 갖는 노드가 없는 경우 (마지막 노드에 추가)
        lastNode.next = new Node(key, value);
        this.#count += 1;
    }

    get(key) {
        const bucketIndex = this._hash(key);

        // key 값을 갖는 노드 탐색
        let node = this.#buckets[bucketIndex];
        while (node != null) {
            if (node.key == key) {
                return node.value;
            }
            node = node.next;
        }

        // key 값을 갖는 노드가 없을 경우
        return null;
    }

    delete(key) {
        const bucketIndex = this._hash(key);

        let node = this.#buckets[bucketIndex];
        
        // 버킷이 비어있는 경우
        if (node == null) return false;
        
        // 버킷의 헤드가 key 값을 갖는 경우
        if (node.key == key) {
            this.#buckets[bucketIndex] = node.next;
            this.#count -= 1;
            return true;
        } 

        // key 값을 갖는 노드 순회
        let previousNode = node;
        node = node.next;
        while (node != null) {
            if (node.key == key) {
                previousNode.next = node.next;
                this.#count -= 1;
                return true;
            }
            previousNode = node;
            node = node.next;
        }

        // key 값을 갖는 노드가 없는 경우
        return false;
    }

    size() {
        return this.#count;
    }

    clear() {
        this.#buckets = new Array(this.#bucketSize).fill(null);
        this.#count = 0;
        return null;
    }

    has(key) {
        const bucketIndex = this._hash(key);
        let node = this.#buckets[bucketIndex];

        // 버킷을 사용중일 경우
        while (node != null) {
            if (node.key == key) {
                return true;
            }
            node = node.next;
        }
        
        // key 값을 갖는 노드가 없는 경우
        return false;
    }

    keys() {
        // key 값을 담을 배열 선언
        const allKeys = new Array(this.#count);
        let indexToStore = 0;
        
        // 순회하며 노드의 키 값을 allKeys에 저장
        this.#buckets.forEach(bucket => {
            let node = bucket;
            while (node) {
                allKeys[indexToStore] = node.key;
                node = node.next;
                indexToStore += 1;
            }
        });

        return allKeys;
    }

    values() {
        const allValues = new Array(this.#count);
        let indexToStore = 0;

        // 순회하며 노드의 value 값을 allValue에 저장
        this.#buckets.forEach(bucket => {
            let node = bucket;
            while (node) {
                allValues[indexToStore] = node.value;
                node = node.next;
                indexToStore += 1;
            }
        });

        return allValues;
    }
}

export { HashMap };
