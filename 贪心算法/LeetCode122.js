/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (prices) {
  let pro = 0;
  for (let i = 1; i < prices.length; i++) {
    if (prices[i] > prices[i - 1]) {
      pro += prices[i] - prices[i - 1];
    }
  }
  return pro;
};
// 时间复杂度：O(n)
// 空间复杂度：O(1)
