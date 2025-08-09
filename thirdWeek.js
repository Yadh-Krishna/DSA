// DSA3
// __________________________________



// class Node {
//     constructor(value) {
//         this.value = value;
//         this.right = null;
//         this.left = null;
//     }
// }

// class BinarySearchTree {
//     constructor() {
//         this.root = null;
//     }

//     insert(value) {
//         const newNode = new Node(value);
//         if (this.root == null) {
//             this.root = newNode;
//             return;
//         }
//         this.insertNode(this.root, newNode);
//     }

//     insertNode(root, newNode) {
//         if (newNode.value < root.value) {
//             if (root.left == null) {
//                 root.left = newNode;
//             } else {
//                 this.insertNode(root.left, newNode);
//             }
//         } else {
//             if (root.right == null) {
//                 root.right = newNode;
//             } else {
//                 this.insertNode(root.right, newNode);
//             }
//         }
//     }

//     search(root, value) {
//         if (!root) {
//             return false;
//         } else {
//             if (root.value === value) {
//                 return true;
//             } else if (value < root.value) {
//                 return this.search(root.left, value);
//             } else {
//                 return this.search(root.right, value);
//             }
//         }
//     }

//     preOrder(root) {
//         if (root) {
//             console.log(root.value);
//             this.preOrder(root.left);
//             this.preOrder(root.right);
//         }
//     }

//     inOrder(root) {
//         if (root) {
//             this.inOrder(root.left);
//             console.log(root.value);
//             this.inOrder(root.right);
//         }
//     }

//     postOrder(root) {
//         if (root) {
//             this.postOrder(root.left);
//             this.postOrder(root.right);
//             console.log(root.value);
//         }
//     }

//     levelOrder() {
//         let queue = [];
//         queue.push(this.root);
//         while (queue.length) {
//             let current = queue.shift();
//             console.log(current.value);
//             if (current.left) queue.push(current.left);
//             if (current.right) queue.push(current.right);
//         }
//     }

//     min(root) {
//         if (!root.left) {
//             return root.value;
//         }
//         return this.min(root.left);
//     }

//     max(root) {
//         if (!root.right) {
//             return root.value;
//         }
//         return this.max(root.right);
//     }

//     delete(value) {
//         this.root = this.deleteNode(this.root, value);
//     }

//     deleteNode(root, value) {
//         if (root == null) return null;

//         if (value < root.value) {
//             root.left = this.deleteNode(root.left, value);
//         } else if (value > root.value) {
//             root.right = this.deleteNode(root.right, value);
//         } else {
//             // Case 1: No children
//             if (!root.left && !root.right) return null;

//             // Case 2: One child
//             if (!root.left) return root.right;
//             if (!root.right) return root.left;

//             // Case 3: Two children
//             let minValue = this.min(root.right);
//             root.value = minValue;
//             root.right = this.deleteNode(root.right, minValue);
//         }

//         return root;
//     }

//     ThirdLargest() {
//         let count = 0;
//         let result = null;

//         function ReverseInorder(node) {
//             if (!node || count >= 3) return;

//             ReverseInorder(node.right);
//             count++;
//             if (count === 3) {
//                 result = node.value;
//                 return;
//             }
//             ReverseInorder(node.left);
//         }

//         ReverseInorder(this.root);
//         return result;
//     }

//     height(root) {
//         if (!root) return 0;
//         let leftHeight = this.height(root.left);
//         let rightHeight = this.height(root.right);
//         return Math.max(leftHeight, rightHeight) + 1;
//     }
// }

// const bst = new BinarySearchTree();
// bst.insert(50);
// bst.insert(30);
// bst.insert(70);
// bst.insert(20);
// bst.insert(40);
// bst.insert(60);
// bst.insert(80);

// console.log("InOrder:");
// bst.inOrder(bst.root);  // Should print sorted values

// console.log("Level Order:");
// bst.levelOrder();       // Should print level by level

// console.log("Search 40:", bst.search(bst.root, 40)); // true
// console.log("Min:", bst.min(bst.root));              // 20
// console.log("Max:", bst.max(bst.root));              // 80
// console.log("Height:", bst.height(bst.root));        // height of tree
// console.log("3rd Largest:", bst.ThirdLargest());     // third largest value

// bst.delete(70);            // Deleting node with two children
// console.log("After deletion:");
// bst.inOrder(bst.root);


// GRAPH
// _____________


// Your code defines a 2D array (or matrix) named Matrix, and then accesses a specific element:


// let Matrix = [
//     [0, 1, 0],
//     [1, 0, 1],
//     [0, 1, 0]
// ];

// console.log(Matrix[0][1]);


// adjacency list 
// ___________

// let Adjacentlist = {
//     'A': ['B'],
//     'B': ['A', 'B'],
//     'C': ['B']
// };

// console.log(Adjacentlist['B']);

// MAX HEAP
// _____________________
// class MaxHeap{
//     constructor(){
//         this.heap=[]
//     }
//     parent(i){
//         return Math.floor((i-1)/2)
//     }th
//     leftChild(i){
//         return i*2+1
//     }
//     rightChild(i){
//         return i*2+2
//     }
//     insert(value){
//         this.heap.push(value)
//         this.heapifyUp(this.heap.length-1)
//     }
//     swap(i,j){
//         [this.heap[i],this.heap[j]]=[this.heap[j],this.heap[i]]
//     }
//     heapifyUp(index){
//         let parentindex=this.parent(index)
//         while(index>0&&this.heap[index]>this.heap[parentindex]){
//             this.swap(index,parentindex)
//             index=parentindex
//             parentindex=this.parent(index)
//         }
//     }
//     heapifyDown(index){
//         let left=this.leftChild(index)
//         let right=this.rightChild(index)
//         let largest=index
//         if(left<this.heap.length&&this.heap[left]>this.heap[largest]){
//             largest=left
//         }
//         if(right<this.heap.length&&this.heap[right]>this.heap[largest]){
//             largest=right
//         }
//         if(largest!==index){
//             this.swap(index,largest)
//             this.heapifyDown(largest)
            
//         }
//     }
//     remove(){
//         if(this.heap.length===0){
//             return -1
//         }
//         if(this.heap.length==1){
//             return this.heap.pop()
//         }
//         const root=this.heap[0]
//         this.heap[0]=this.heap.pop()
//         this.heapifyDown(0)
//         return root
//     }
//     heapSort(arr){
//         let result=[]
//         const maxheap=new MaxHeap()
//         for(let value of arr){
//             maxheap.insert(value)
//         }
//         while(maxheap.heap.length>0){
//             result.push(maxheap.remove())
//         }
//         return result.reverse()
//     }
//     print(){
//         console.log(this.heap)
//     }
// }

// const heap=new MaxHeap()
// heap.insert(10)
// heap.insert(20)
// heap.insert(30)
// heap.insert(40)
// heap.print()
// heap.remove()
// heap.print()
// console.log(heap.heapSort([2,4,8,-1,17]))


// MIN HEAP
// _______________
// class MinHeap{
//     constructor(){
//         this.heap=[]
//     }
//     parent(i){
//         return Math.floor((i-1)/2)
//     }
//     leftChild(i){
//         return i*2+1
//     }
//     rightChild(i){
//         return i*2+2
//     }
//     insert(value){
//         this.heap.push(value)
//         this.heapifyUp(this.heap.length-1)
//     }
//     swap(i,j){
//         [this.heap[i],this.heap[j]]=[this.heap[j],this.heap[i]]
//     }
//     heapifyUp(index){
//         let parentindex=this.parent(index)
//         while(index>0&&this.heap[index]<this.heap[parentindex]){
//             this.swap(index,parentindex)
//             index=parentindex
//             parentindex=this.parent(index)
//         }
//     }
//     heapifyDown(index){
//         let left=this.leftChild(index)
//         let right=this.rightChild(index)
//         let smaller=index
//         if(left<this.heap.length&&this.heap[left]<this.heap[smaller]){
//             smaller=left
//         }
//         if(right<this.heap.length&&this.heap[right]<this.heap[smaller]){
//             smaller=right
//         }
//         if(index!==smaller){
//             this.swap(index,smaller)
//             this.heapifyDown(smaller)
//         }
//     }
//     remove(){
//         if(this.heap.length==0){
//             return -1
//         }
//         if(this.heap.length===1){
//             return this.heap.pop()
//         }
//         let root=this.heap[0]
//         this.heap[0]=this.heap.pop()
//         this.heapifyDown(0)
//         return root
        
//     }
//     print(){
//         console.log(this.heap)
//     }
//     heapSort(arr){
//         const minheap=new MinHeap()
//         let result=[]
//         for(let value of arr){
//             minheap.insert(value)
//         }
//         while(minheap.heap.length>0){
//             result.push(minheap.remove())
//         }
//         return result
//     }
// }


// const heap=new MinHeap()
// heap.insert(10)
// heap.insert(20)
// heap.insert(30)
// heap.insert(40)
// heap.remove()
// heap.print()
// console.log(heap.heapSort([4,2,8,22,11,5]))



// TRIE
// ____________________________
// class TrieNode {
//     constructor() {
//         this.children = {};
//         this.isEnd = false;
//     }
// }

// class Trie {
//     constructor() {
//         this.root = new TrieNode();
//     }

//     insert(word) {
//         let node = this.root;
//         for (let char of word) {
//             if (!node.children[char]) {
//                 node.children[char] = new TrieNode();
//             }
//             node = node.children[char];
//         }
//         node.isEnd = true;
//     }

//     search(word) {
//         let node = this.root;
//         for (let char of word) {
//             if (!node.children[char]) return false;
//             node = node.children[char];
//         }
//         return node.isEnd;
//     }

//     startWith(prefix) {
//         let node = this.root;
//         for (let char of prefix) {
//             if (!node.children[char]) return false;
//             node = node.children[char];
//         }
//         return true;
//     }

//     AutoComplete(prefix) {
//         let words = [];
//         let node = this.root;
//         for (let char of prefix) {
//             if (!node.children[char]) {
//                 return [];
//             }
//             node = node.children[char];
//         }
//         this.collectionofWord(prefix, node, words);
//         return words;
//     }

//     collectionofWord(prefix, node, words) {
//         if (node.isEnd) {
//             words.push(prefix);
//         }
//         for (let key in node.children) {
//             this.collectionofWord(prefix + key, node.children[key], words);
//         }
//     }

//     delete(word) {
//         this.deleteword(this.root, word, 0);
//     }

//     deleteword(node, word, index) {
//         if (index === word.length) {
//             if (!node.isEnd) return false;
//             node.isEnd = false;
//             return Object.keys(node.children).length === 0;
//         }

//         const char = word[index];
//         const childNode = node.children[char];
//         if (!childNode) return false;

//         const shouldDeleteCurrentnode = this.deleteword(childNode, word, index + 1);
//         if (shouldDeleteCurrentnode) {
//             delete node.children[char];
//             return Object.keys(node.children).length === 0 && !node.isEnd;
//         }

//         return false;
//     }
// }

// // Testing
// const trie = new Trie();

// trie.insert("cat");
// trie.insert("car");
// trie.insert("cart");
// trie.insert("dog");

// console.log(trie.search("cat"));       // true
// console.log(trie.search("cap"));       // false
// console.log(trie.startWith("ca"));     // true
// console.log(trie.AutoComplete("ca"));  // [ 'cat', 'car', 'cart' ]

// // Deleting a word
// trie.delete("car");
// console.log(trie.search("car"));       // false
// console.log(trie.AutoComplete("ca"));  // [ 'cat', 'cart' ]


// Heap Sort
// ____________

// function heapify(arr,n,i){
//     let larger=i
//     let left=2*i+1
//     let right=2*i+2
//     if(left<n&&arr[left]>arr[larger]){
//         larger=left
//     }
//     if(right<n&&arr[right]>arr[larger]){
//         larger=right
//     }
//     if(larger!==i){
//         [arr[larger],arr[i]]=[arr[i],arr[larger]]
//         heapify(arr,n,larger)
//     }
// }




// function HeapSort(arr){
//     let n=arr.length
//     for(let i=Math.floor(n/2)-1;i>=0;i--){
//         heapify(arr,n,i)
//     }
//     for(let i=n-1;i>0;i--){
//         [arr[0],arr[i]]=[arr[i],arr[0]]
//         heapify(arr,i,0)
//     }
//     return arr
// }

// console.log(HeapSort([3,5,19,12,7,9,12]))





// Graph  undirected, unweighted graph
// ___________________________________

// class Graph{
//     constructor(){
//         this.adjacencylist={}
//     }
//     addVertex(vertex){
//         if(!this.adjacencylist[vertex]){
//             this.adjacencylist[vertex]=new Set()
//         }
//     }
//     addEdge(vertex1,vertex2){
//         if(!this.adjacencylist[vertex1]){
//             this.addVertex(vertex1)
//         }
//         if(!this.adjacencylist[vertex2]){
//             this.addVertex(vertex2)
//         }
//         this.adjacencylist[vertex1].add(vertex2)
//         this.adjacencylist[vertex2].add(vertex1)
//     }
//     hasEdge(vertex1,vertex2){
//         return(
//             this.adjacencylist[vertex1].has(vertex2)&&
//             this.adjacencylist[vertex2].has(vertex1)
//             )
//     }
//     removeVertex(vertex){
//         if(!this.adjacencylist[vertex]){
//             return
//         }
//         for(let adjacentvertex of this.adjacencylist[vertex]){
//             this.removeEdge(vertex,adjacentvertex)
//         }
//         delete this.adjacencylist[vertex]
//     }
//     removeEdge(vertex1,vertex2){
//         this.adjacencylist[vertex1].delete(vertex2)
//         this.adjacencylist[vertex2].delete(vertex1)
//     }
//    bfs(start){
//        let queue=[start]
//        let visited=new Set()
//        visited.add(start)
//        while(queue.length>0){
//            let vertex=queue.shift()
//            console.log(vertex)
           
//            for(let neighbour  of this.adjacencylist[vertex]){
//                if(!visited.has(neighbour)){
//                    visited.add(neighbour)
//                    queue.push(neighbour)
//                }
//            }
//        }
//    }
//    dfs(start,visited=new Set()){
//        if(!visited.has(start)){
//            console.log(start)
//            visited.add(start)
           
//            for(let neighbour  of this.adjacencylist[start]){
//                if(!visited.has(neighbour)){
//                    this.dfs(neighbour,visited)
//                }
//            }

//        }
//    }
    
    
    
    
//     display(){
//        for(let vertex in this.adjacencylist){
//         console.log(vertex+'->'+[...this.adjacencylist[vertex]])
//        }
//     }
// }

// const graph=new Graph()
// graph.addVertex("A")
// graph.addVertex("B")
// graph.addVertex("C")
// graph.addEdge("A","B")
// graph.addEdge("A","C")
// graph.addEdge("B","D")
// graph.bfs("A")
// graph.dfs("A")



// function isValid(s){
    
//     let stack=[]
//     let pairs={
//         ')':'(',
//         '}':'{',
//         ']':'['
//     }
//     for(let char of s){
//         if(char=='('||char=='{'||char=='['){
//             stack.push(char)
//         }else{
//             if(stack.length==0||stack.pop()!==pairs[char]){
//                 return false
//             }
//         }
//     }
//     return stack.length==0
// }

// console.log(isValid("(]"))




// Sort Stack Using STack
// ____________________________
// function sortStack(inputStack){
//     let tempStack=[]
//     while(inputStack.length>0){
//         let temp=inputStack.pop()
//         while(tempStack.length>0&&tempStack[tempStack.length-1]>temp){
//             inputStack.push(tempStack.pop())
//         }
//         tempStack.push(temp)
        
//     }
//     while(tempStack.length>0){
//         inputStack.push(tempStack.pop())
//     }
//     return inputStack
// }


// console.log(sortStack([2,6,3,29,67,15]))