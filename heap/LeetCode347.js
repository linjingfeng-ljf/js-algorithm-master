/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
// 方法一：哈希表+优先队列（普通写法）
var topKFrequent = function (nums, k) {
  const map = new Map();
  nums.forEach((n) => {
    map.set(n, map.has(n) ? map.get(n) + 1 : 1);
  });
  const list = Array.from(map).sort((a, b) => b[1] - a[1]);
  return list.slice(0, k).map((n) => n[0]);
};
// 时间复杂度：O(nlogk)
// 空间复杂度：O(n)

// 最小堆类
class MinHeap {
  constructor() {
    this.heap = [];
  }
  // 交换元素
  swap(i1, i2) {
    const temp = this.heap[i1];
    this.heap[i1] = this.heap[i2];
    this.heap[i2] = temp;
  }
  // 获取父节点索引
  getParentIndex(i) {
    // return Math.floor((i - 1) / 2);
    return (i - 1) >> 1; // 二进制：右移一位相当于除以2，取商
  }
  // 获取左子节点索引
  getLeftIndex(i) {
    return i * 2 + 1;
  }
  // 获取右子节点索引
  getRightIndex(i) {
    return i * 2 + 2;
  }
  // 上移操作
  shiftUp(index) {
    if (index == 0) {
      return;
    }
    const parentIndex = this.getParentIndex(index);
    if (this.heap[parentIndex]?.value > this.heap[index]?.value) {
      this.swap(parentIndex, index);
      this.shiftUp(parentIndex);
    }
  }
  // 下移操作
  shiftDown(index) {
    const leftIndex = this.getLeftIndex(index);
    const rightIndex = this.getRightIndex(index);
    if (this.heap[leftIndex]?.value < this.heap[index]?.value) {
      this.swap(leftIndex, index);
      this.shiftDown(leftIndex);
    }
    if (this.heap[rightIndex]?.value < this.heap[index]?.value) {
      this.swap(rightIndex, index);
      this.shiftDown(rightIndex);
    }
  }

  // 插入元素
  insert(value) {
    this.heap.push(value);
    this.shiftUp(this.heap.length - 1);
  }
  // 删除堆顶元素
  pop() {
    this.heap[0] = this.heap.pop();
    this.shiftDown(0);
  }
  // 查看堆顶元素
  peek() {
    return this.heap[0];
  }
  // 获取堆的大小
  size() {
    return this.heap.length;
  }
}

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
// 方法二：最小堆类
var topKFrequent1 = function (nums, k) {
  const map = new Map();
  nums.forEach((n) => {
    map.set(n, map.has(n) ? map.get(n) + 1 : 1);
  });
  const h = new MinHeap();
  map.forEach((value, key) => {
    // 这里的value是出现次数（map插入的时候，value是在第二位，map遍历的时候，value却在第一位）
    // 这里的key是元素值 n （map插入的时候，n是在第一位，map遍历的时候，n却在第二位）
    h.insert({ value, key });
    if (h.size() > k) {
      h.pop();
    }
  });
  return h.heap.map((a) => a.key);
};
// 时间复杂度：O(nlogk)
// 空间复杂度：O(n)
