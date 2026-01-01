function Node(data = null, left = null, right = null) {
   return {
      data,
      left,
      right,
   };
}

function buildTree(array, start, end) {
   if (start > end) return null;

   let mid = Math.floor((start + end) / 2);

   let root = Node(array[mid]);

   root.left = buildTree(array, start, mid - 1);
   root.right = buildTree(array, mid + 1, end);

   return root;
}

function Tree(array) {
   const root = buildTree(array, 0, array.length - 1);

   return {
      root,
      insert(value, current = this.root) {
         if (this.root === null) return (this.root = Node(value));

         if (current.data > value) {
            if (current.left === null) {
               current.left = Node(value);
            } else {
               console.log(current.left);
               this.insert(value, current.left);
            }
         } else if (current.data < value) {
            if (current.right === null) {
               current.right = Node(value);
            } else {
               this.insert(value, current.right);
            }
         }
      },

      delete(value, current = this.root, previous = null) {
         if (!current) return null;

         if (current.data === value) {
            if (!current.left && !current.right) {
               if (!previous) {
                  this.root = null;
               } else if (previous.data < value) {
                  previous.right = null;
               } else {
                  previous.left = null;
               }
               return null;
            } else if (current.left && current.right) {
               let successorParent = current;
               let successor = current.right;
               while (successor.left) {
                  successorParent = successor;
                  successor = successor.left;
               }

               current.data = successor.data;

               if (successorParent !== current) {
                  successorParent.left = successor.right;
               } else {
                  successorParent.right = successor.right;
               }
               return current;
            } else {
               const child = current.left || current.right;
               if (!previous) {
                  this.root = child;
               } else if (previous.data < value) {
                  previous.right = child;
               } else {
                  previous.left = child;
               }
               return child;
            }
         } else if (current.data < value) {
            return this.delete(value, current.right, current);
         } else {
            return this.delete(value, current.left, current);
         }
      },

      find(value, current = this.root) {
         if (!current) return null;

         if (current.data === value) {
            return current;
         } else if (value < current.data) {
            return this.find(value, current.left);
         } else {
            return this.find(value, current.right);
         }
      },
      levelOrder() {},
      inorder() {},
      preorder() {},
      postorder() {},
      height(node) {},
      depth(node) {},
      isBalanced() {},
      rebalance() {},
   };
}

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

let arr = [
   20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160, 170, 180,
];
// let arr = [20, 30, 40, 50, 60, 70];
const myTree = Tree(arr);
// console.log(myTree.insert(9));
// console.log(myTree.insert(2));
// console.log(myTree.delete(180));
console.log(myTree.find(160));
console.log(myTree.root);
// console.log(buildTree(arr, 0, arr.length - 1));

prettyPrint(myTree.root);
