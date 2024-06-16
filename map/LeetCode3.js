/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function (s) {
  let l = 0;
  let res = 0;
  const map = new Map();
  for (let r = 0; r < s.length; r++) {
    if (map.has(s[r]) && map.get(s[r]) >= l) {
      // map.get(s[r]) >= l
      // 循环到最后一个a时，如果没有上面的判断，那么l就会从2，变回a的索引下标0，再加1，等于1。最后r是6，l是1，res为6-1+1=6。正确结果为5
      l = map.get(s[r]) + 1;
    }
    res = Math.max(res, r - l + 1);
    map.set(s[r], r);
  }
  return res;
};
const t = lengthOfLongestSubstring("abbcdea");

// 时间复杂度o(n)
// 空间复杂度o(n)
