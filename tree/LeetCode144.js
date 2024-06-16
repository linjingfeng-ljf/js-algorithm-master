/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number[]}
 */
// 方法一（递归）
var preorderTraversal = function (root) {
  if (!root) return [];
  const res = [];
  const rec = (n) => {
    res.push(n.val);
    if (n.left) rec(n.left);

    if (n.right) rec(n.right);
  };
  rec(root);
  return res;
};
// 时间复杂度：O(n)
// 空间复杂度：O(n)

// 方法一（非递归）
var preorderTraversal1 = function (root) {
  const res = [];
  const stack = [];
  if (root) stack.push(root);
  while (stack.length) {
    const n = stack.pop();
    res.push(n.val);
    if (n.right) stack.push(n.right);
    if (n.left) stack.push(n.left);
  }
  return res;
};
// 时间复杂度：O(n)
// 空间复杂度：O(n)
