function defaultHash(key, primeNumber = 31, bucketSize= 101) {
    let hashCode = 0;
    for (i = 0; i < key.length; i++) {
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

    #buckets;
    #count;

    constructor(bucketSize = 101, hashFunction = defaultHash) {
        this.bucketSize = bucketSize;
        this.#buckets = new Array(this.bucketSize);
        this.#count = 0;

        this._hash = (key) => hashFunction(key, this.bucketSize);
    }
}
