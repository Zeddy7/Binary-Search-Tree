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
         if (!this.root) return (this.root = Node(value));

         if (current.data > value) {
            if (!current.left) {
               current.left = Node(value);
            } else {
               this.insert(value, current.left);
            }
         } else if (current.data < value) {
            if (!current.right) {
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
      levelOrder(callback) {
         if (typeof callback !== "function") {
            throw new Error("A callback function is required for levelOrder.");
         }
         let current = this.root;
         if (current === null) return null;

         let queue = [];
         queue.push(current);

         while (queue.length) {
            let newEntry = queue.shift();
            callback(newEntry);
            if (newEntry.left) queue.push(newEntry.left);
            if (newEntry.right) queue.push(newEntry.right);
         }
      },
      preOrder(callback, current = this.root) {
         if (typeof callback !== "function") {
            throw new Error("A callback function is required for levelOrder.");
         }

         if (current === null) return null;
         callback(current);
         this.preOrder(callback, current.left);
         this.preOrder(callback, current.right);
      },
      inOrder(callback, current = this.root) {
         if (typeof callback !== "function") {
            throw new Error("A callback function is required for levelOrder.");
         }

         if (current === null) return null;

         this.inOrder(callback, current.left);
         callback(current);
         this.inOrder(callback, current.right);
      },
      postOrder(callback, current = this.root) {
         if (typeof callback !== "function") {
            throw new Error("A callback function is required for levelOrder.");
         }

         if (current === null) return null;

         this.postOrder(callback, current.left);
         this.postOrder(callback, current.right);
         callback(current);
      },
      height(value) {
         let target = this.find(value);
         if (!target) return null;

         const calculate = curr => {
            if (!curr) return -1;

            return 1 + Math.max(calculate(curr.left), calculate(curr.right));
         };

         return calculate(target);
      },

      depth(value, current = this.root, count = 0) {
         if (!current) return null;
         if (!value) return -1;

         if (current.data === value) {
            return count;
         } else if (current.data < value) {
            return this.depth(value, current.right, count + 1);
         } else {
            return this.depth(value, current.left, count + 1);
         }
      },

      isBalanced() {
         const checkHeightAndBalance = node => {
            if (!node) {
               return 0;
            }

            const leftHeight = checkHeightAndBalance(node.left);
            if (leftHeight === -1) {
               return -1;
            }

            const rightHeight = checkHeightAndBalance(node.right);
            if (rightHeight === -1) {
               return -1;
            }

            if (Math.abs(leftHeight - rightHeight) > 1) {
               return -1; // Current node is unbalanced
            }

            return Math.max(leftHeight, rightHeight) + 1;
         };

         return checkHeightAndBalance(this.root) !== -1;
      },

      rebalance() {
         let newArr = [];
         this.inOrder(node => {newArr.push(node.data)});
         this.root = buildTree(newArr, 0, newArr.length - 1);
      },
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

let arr = [10, 20, 30, 50, 70, 80, 90];
// let arr = [20, 30, 40, 60, 70, 80];

const myTree = Tree(arr);
myTree.insert(35);
myTree.insert(38);
// myTree.insert(39)
// console.log(myTree.insert(40));
// console.log(myTree.insert(50));
// console.log(myTree.insert(60));
// console.log(myTree.delete(180));
console.log(myTree.find(50));
console.log(myTree.height(100));
console.log(myTree.depth(100));
console.log(myTree.isBalanced());
console.log(myTree.rebalance());
console.log(myTree.root);
// console.log(myTree.find(50));

prettyPrint(myTree.root);

const printNodeValue = node => {
   console.log(`Processing node with value: ${node.data}`);
};
// console.log("Starting level-Order traversal:");
// myTree.levelOrder(printNodeValue);
// myTree.preOrder(printNodeValue);
// myTree.inOrder(printNodeValue);
// myTree.postOrder(printNodeValue);
