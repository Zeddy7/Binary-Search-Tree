import BinaryTree from "./binaryTree.js";

const prettyPrint = (node, prefix = "", isLeft = true) => {
   if (node === null) {
      return;
   }
   if (node.right !== null) {
      prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
   }
   console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
   if (node.left !== null) {
      prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
   }
};

const randomNums = [1, 5, 10, 15, 20, 25, 30];
const myTree = BinaryTree(randomNums);

console.log("--- INITIAL BALANCED TREE ---");
prettyPrint(myTree.root);
console.log("Is Balanced:", myTree.isBalanced());

const levelOrderList = [];
const preOrderList = [];
const inOrderList = [];
const postOrderList = [];

myTree.levelOrder(node => levelOrderList.push(node.data));
myTree.preOrder(node => preOrderList.push(node.data));
myTree.inOrder(node => inOrderList.push(node.data));
myTree.postOrder(node => postOrderList.push(node.data));

console.log("Level Order:", levelOrderList);
console.log("Pre Order:", preOrderList);
console.log("In Order (Sorted):", inOrderList);
console.log("Post Order:", postOrderList);

console.log("\n--- UNBALANCING THE TREE ---");
myTree.insert(101);
myTree.insert(102);
myTree.insert(103);
myTree.insert(104);
prettyPrint(myTree.root);
console.log("Is Balanced after inserts:", myTree.isBalanced());

const testVal = 102;
console.log(`Height of ${testVal}:`, myTree.height(testVal));
console.log(`Depth of ${testVal}:`, myTree.depth(testVal));

const testVal2 = 101;
const foundNode = myTree.find(testVal2);
console.log(`Find:${testVal2}`, foundNode ? "Found Node Object" : "Not Found");

console.log("\n--- REBALANCING ---");
myTree.rebalance();
console.log("Is Balanced after rebalance:", myTree.isBalanced());
prettyPrint(myTree.root);

console.log("\n--- DELETION (Removing 20 and 102) ---");
myTree.delete(20);
myTree.delete(102);
prettyPrint(myTree.root);

const finalCheck = [];
myTree.inOrder(node => finalCheck.push(node.data));
console.log("Final In-Order Data:", finalCheck);