const bt = require("./bt");

// 递归
const postorder = (root) => {
  if (!root) {
    return;
  }
  postorder(root.left);
  postorder(root.right);
  console.log(root.val);
};

// 非递归
// 思路：左右根，反过来就是根右左，跟先序逻辑很像
// 做法：先序遍历（需要换一下左右位置），再用一个堆栈 outputStack 反向记录，最后输出
const postorder1 = (root) => {
  if (!root) {
    return;
  }
  const outputStack = [];
  const stack = [root];
  while (stack.length) {
    const n = stack.pop();
    outputStack.push(n);
    if (n.left) stack.push(n.left);
    if (n.right) stack.push(n.right);
  }
  while (outputStack.length) {
    const n = outputStack.pop();
    console.log(n.val);
  }
};

// 后序遍历
postorder(bt);
