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
    if (this.heap[parentIndex] > this.heap[index]) {
      this.swap(parentIndex, index);
      this.shiftUp(parentIndex);
    }
  }
  // 下移操作
  shiftDown(index) {
    const lastIndex = this.size() - 1; // 最后一个节点的位置
    const leftIndex = this.getLeftIndex(index);
    const rightIndex = this.getRightIndex(index);

    // 找出左右节点中value小的节点
    let findIndex = index;
    if (leftIndex <= lastIndex && this.heap[leftIndex] < this.heap[findIndex]) {
      findIndex = leftIndex;
    }
    if (
      rightIndex <= lastIndex &&
      this.heap[rightIndex] < this.heap[findIndex]
    ) {
      findIndex = rightIndex;
    }

    if (findIndex !== index) {
      this.swap(findIndex, index); // 交换当前元素和左右节点中value小的
      this.shiftDown(findIndex);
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
 * @return {number}
 */
var findKthLargest = function (nums, k) {
  const h = new MinHeap();
  nums.forEach((n) => {
    h.insert(n);
    if (h.size() > k) {
      h.pop();
    }
  });
  return h.peek();
};
// 时间复杂度：O(n*logk)
// 空间复杂度：O(k)
