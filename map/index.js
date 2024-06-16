const m = new Map();

// 增
m.set("a", "aa");
m.set("b", "bb");
m.set("a", "bb"); // 覆盖上面的 m.set("a", "aa");
m.set("a1", "bb");

// 删
m.delete("b");
// m.clear();

// 改
m.set("a", "aaa");
