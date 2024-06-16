const instanceOf = (a, b) => {
  let p = a;
  while (p) {
    if (p === b.prototype) {
      return true;
    }
    p = p.__proto__; // 遍历原型链（链表）
  }
  return false;
};
