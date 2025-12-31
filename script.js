function Node(data = null, left = null, right = null) {
   return {
      data,
      left,
      right,
   };
}

function Tree(array) {
   const root = buildTree(array, 0, array.length - 1);
   return { root };
}


function buildTree(array, start, end) {
   if (start > end) return null;

   mid = Math.floor((start + end) / 2);
   
   let root = Node(array[mid]);

   root.left = buildTree(array, start, mid - 1);
   root.right = buildTree(array, mid + 1, end)

   return root;
}



const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null) {
    return;
  }
  if (node.right !== null) {
    prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  }
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  if (node.left !== null) {
    prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
  }
};

let arr = [1, 2, 3, 4, 5, 6, 7, 8];

const myTree = Tree(arr);

prettyPrint(myTree.root);
