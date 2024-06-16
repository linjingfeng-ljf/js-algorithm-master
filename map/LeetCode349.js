/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var intersection = function (nums1, nums2) {
  const map = new Map();
  nums1.forEach((item) => {
    map.set(item, true);
  });
  const res = [];
  nums2.forEach((item) => {
    if (map.has(item)) {
      res.push(item);
      map.delete(item);
    }
  });
  return res;
};

// 时间复杂度：O(n+m)
// 空间复杂度：O(n)
