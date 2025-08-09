// DSA
// ________________________________________________________________________________________________________________________________


// Fibbinocci series
// ________________

// function fibinnocci(n){
//     let arr=[0,1,1]
    
//     for(let i=3;i<n;i++){
//         arr[i]=arr[i-1]+arr[i-2]
//     }
//     return arr
    
// }

// console.log(fibinnocci(5))

// Answer:[ 0, 1, 1, 2, 3 ]

// Factorial Function
// __________________
// function Factorial(n){
//     let result=1
//     for(let i=1;i<=n;i++){
//         result= result*i
//     }
//     return result
    
// }
// console.log(Factorial(7))

// Answer:5040

// IsPrime 
// ________
// function isPrime(n){
//     if(n<2){
//         return false
//     }
//     let count=1
//     for(let i=2;i<Math.sqrt(n);i++){
//         if(n%i==0){
//             return false
//         }
        
//     }return true
    
// }

// console.log(isPrime(5))

// Answer:true

// IsPowerOfTwo
// ____________

// function isPowerOfTwo(n){
// if(n<1){
// return false
// }
// while(n>1){
// if(n%2!==0){
// return false
// }n=n/2
// }return true

// }

// console.log(isPowerOfTwo(8))

// itsOnBinary
// ___________
// function isPowerOfTwo(n){
    
//     if(n<1){
//       return false  
//     }
//     return (n&(n-1))==0
// }

// console.log(isPowerOfTwo(8))


// Recursion
// ____________
// function multiply(arr){
//     if(arr.length<=0){
//         return 1
//     }else return arr[arr.length-1]*multiply(arr.slice(0,arr.length-1))
// }

// console.log(multiply([1,2,3,4]))

// Factorial in Recursion
// ________________
// function Factorial(n){
//     if(n<=0){
//         return 1
//     }
//     return n*Factorial(n-1)
    
// }
// console.log(Factorial(5))


// fibinnocci Recursion
// ___________________
// function fibinnocci(n){
//     if(n<2)return n
//     return fibinnocci(n-1)+fibinnocci(n-2)
// }

// console.log(fibinnocci(6))

// STRING REVERSE IN RECURSIVE FUNCTION
// ___________________________________
// function BackPrint(str){
//     if(str.length==0){
//         return ""
//     }
//     return BackPrint(str.slice(1))+str[0]
// }

// console.log(BackPrint("RigidBorn"))

// Linear Search
// ______________
// function linearSearch(arr,target){
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]==target){
//             return i
//         }
//     }
//     return -1
    
// }
// console.log(linearSearch([2,4,5,8,3,11,7],3))

// Binary Search
// ______________
// function BinarySearch(arr,target){
//     let leftIndex=0;
//     let rightIndex=arr.length-1
    
//     while(leftIndex<=rightIndex){
//         let middileIndex=Math.floor((leftIndex+rightIndex)/2)
//         if(arr[middileIndex]==target){
//            return middileIndex 
//         }
//         if(target<arr[middileIndex]){
//             rightIndex=middileIndex-1
//         }else{
//             leftIndex=middileIndex+1
//         }
//     }return -1
    
// }

// console.log(BinarySearch([-5,2,4,6,7,9,11,17],9))

// Recursive BinarySearch
// _______________________
// function recursiveBinarySearch(arr,target){
//     return search(arr,target,0,arr.length-1)
    
// }
// function search(arr,target,leftindex,rightindex){
//     if(leftindex>rightindex){
//         return -1
//     }
//     let middileindex=Math.floor((leftindex+rightindex)/2)
//     if(target==arr[middileindex]){
//         return middileindex
//     }
//     if(target<arr[middileindex]){
//         return search(arr,target,leftindex,middileindex-1)
//     }else{
//         return search(arr,target,middileindex+1,rightindex)
//     }
// }

// console.log(recursiveBinarySearch([-5,2,3,4,6,9,10,13],9))

// LINKED LIST BASICS
// ____________________
// class Node{
//     constructor(value){
//         this.value=value
//         this.next=null
//     }
// }
// class LinkedList{
//     constructor(value){
//         this.head=null
//         this.size=0
//     }
//     isEmpty(){
//         return this.size==0
//     }
//     getSize(){
//         return this.size
//     }
    
//    prepend(value){
//        const node=new Node(value)
//        if(this.isEmpty()){
//            this.head=node
//        }else{
//          node.next=this.head
//        this.head=node  
//        }this.size++
       
//    } 
    
    
//     append(value){
//         const node=new Node(value)
//         if(this.isEmpty()){
//             this.head=node
//         }else{
//             let prev=this.head
//             while(prev.next){
//                 prev=prev.next
//             }
//             prev.next=node
//         }this.size++
//     }
    
//     insert(index,value){
//         if(index<0||index>=this.size){
//             return
//         }
//         if(index==0){
//           this.prepend(value)  
//         }else{
//             const node=new Node(value)
//             let prev=this.head
//             for(let i=0;i<index-1;i++){
//                 prev=prev.next
//             }
//             node.next=prev.next
//             prev.next=node
//         }this.size++
//     }
//     remove(index){
//         if(index<0||index>=this.size){
//             return null
//         }
//         let removenode
//         if(index==0){
//           removenode=this.head
//           this.head=this.head.next
//         }else{
//             let prev=this.head
//             for(let i=0;i<index-1;i++){
//                prev=prev.next 
//             }
//             removenode=prev.next
//             prev.next=removenode.next
//         }this.size--
//         return removenode.value
//     }
//     removeValue(value){
//         if(this.isEmpty()){
//             return null
//         }
//         if(this.head.value==value){
//             this.head=this.head.next
//             this.size--
//             return value
//         }else{
//             let prev=this.head
//             while(prev.next&&prev.next.value!==value){
//                 prev=prev.next
//             }
//             if(prev.next){
//                 let removenode=prev.next
//                 prev.next=removenode.next
//                 this.size--
//                 return value
//             }
//             return null
//         }
//     }
    
//     search(value){
//         if(this.isEmpty()){
//             return -1
//         }
//         let i=0
//         let curr=this.head
//         while(curr){
//             if(curr.value===value){
//                 return i
//             }
//             curr=curr.next
//             i++
//         }
//         return -1
//     }
    
//   reverse(){
//       let prev=null
//       let curr=this.head
//       while(curr){
//           let next=curr.next
//           curr.next=prev
//           prev=curr
//           curr=next
//       }
//       this.head=prev
//   }
//   middile(){
//         if(this.isEmpty()){
//             return null
//         }
//         let slow=this.head
//         let fast=this.head
//         while(fast!==null&fast.next!==null){
//             slow=slow.next
//             fast=fast.next.next
//         }
//         return slow.value
//     }
    
    
//     print(value){
//         if(this.isEmpty()){
//             console.log('list is empty')
//         }else{
//             let curr=this.head
//             let listValues=" "
//             while(curr){
//              listValues+=`${curr.value} `  
//              curr=curr.next
//             }console.log(listValues.trim())
//         }
        
//     }
// }

// const list=new LinkedList()
// list.prepend(40)
// list.prepend(80)
// list.prepend(120)
// list.prepend(160)
// list.insert(2,100)
// list.remove(0)
// list.removeValue(1300)
// console.log(list.search(40))
// list.reverse()
// list.print()


// Double LikedList finding Middileelement
// _______________________________________
// class Node{
//     constructor(value){
//         this.value=value
//         this.next=null
//         this.prev=null
//     }
// }
// class DoubleLinkedList{
//     constructor(value){
//         this.head=null
//         this.tail=null
//         this.size=0
//     }
//     isEmpty(){
//         return this.size==0
//     }
//     getSize(){
//         return this.size
//     }
//     append(value){
//         const node=new Node(value)
//         if(this.isEmpty()){
//             this.head=node
//             this.tail=node
//         }else{
//             this.tail.next=node
//             node.prev=this.tail
//             this.tail=node
            
//         }this.size++
//     }
//     findMidile(){
//         if(this.isEmpty()){
//             console.log('list is Empty')
//         }else{
//             let middil=Math.floor(this.size/2)
//             let curr=this.head
//             for(let i=0;i<middil;i++){
//                 curr=curr.next
//             }
//             console.log(curr.value)
//         }
//     }
    
    
//     print(value){
//         if(this.isEmpty()){
//             console.log("list is empty")
//         }else{
//             let curr=this.head
//             let listValues=[]
//             while(curr){
//                 listValues.push(`${curr.value} `)
//                 curr=curr.next
//             }
//             console.log(listValues)
//         }
//     }
//     printReverse(value){
//         if(this.isEmpty()){
//             console.log("list is Empty")
//         }else{
//             let curr=this.tail
//            let listValues=[]
//             while(curr){
//                 listValues.push(`${curr.value}`)
//                 curr=curr.prev
//             }console.log(listValues)
//         }
//     }
// }

// const list=new DoubleLinkedList() 
// list.append(20)
// list.append(40)
// list.append(60)
// list.append(80)
// list.printReverse()
// list.findMidile()


// double linked list add midd and remove midd
// ________________________________________
// class Node{
//     constructor(value){
//         this.value=value
//         this.prev=null
//         this.next=null
//     }
// }
// class LinkedList{
//     constructor(value){
//         this.head=null
//         this.tail=null
//         this.size=0
//     }
//     isEmpty(){
//         return this.size==0
//     }
//     getSize(){
//         return this.size
//     }
//     append(value){
//         const node=new Node(value)
//         if(this.isEmpty()){
//             this.head=node
//             this.tail=node
//         }else{
//             this.tail.next=node
//             node.prev=this.tail
//             this.tail=node
            
//         }this.size++
//     }
//     insertmidd(value){
//         const node=new Node(value)
//         if(this.isEmpty()){
//             this.head=node
//             this.tail=node
            
//         }else{
//             let i=0
//             let midd=Math.floor(this.size/2)
//             let curr=this.head
//             while(i<midd){
//                 curr=curr.next
//                 i++
//             }
//             node.next=curr
//             node.prev=curr.prev
//             if(curr.prev){
//                 curr.prev.next=node
//             }else{
//                 this.head
//             }
//             curr.prev=node
//         }this.size++
//     }
//     removemidd(value){
//         const node=new Node(value)
//         if(this.isEmpty()){
//             this.head=node
//             this.tail=node
            
//         }else{
//             let i=0
//             let curr=this.head
//             let midd=Math.floor(this.size/2)
//             while(i<midd){
//                 curr=curr.next
//                 i++
//             }
//             if(curr.prev){
//                 curr.prev.next=curr.next
//             }else{
//                 this.head=curr.next
//             }
//             if(curr.next){
//                 curr.next.prev=curr.prev
//             }else{
//                 this.tail=curr.prev
//             }this.szie--
//         }
//     }
//     print(value){
//         if(this.isEmpty()){
//             console.log('list is empty')
//         }else{
//             let curr=this.head
//             let listValues=""
//             while(curr){
//                 listValues+=`${curr.value} `
//                 curr=curr.next
//             }console.log(listValues)
//         }
//     }
// }
// const list=new LinkedList()
// list.append(10)
// list.append(20)
// list.append(30)
// list.append(40)
// list.insertmidd(900)
// list.removemidd()
// list.print()


// removemid in singlel linked list
// ________________________________
// removemidd(){
//         if(this.isEmpty()){
//             return null
//         }
//         let fast=this.head
//         let slow=this.head
//         let prev=null
//         while(fast!=null&&fast.next!=null){
//             fast=fast.next.next
//             prev=slow
//             slow=slow.next
//         }
//         if(prev==null){
//             this.head=this.head.next
//         }else{
//             prev.next=slow.next
//         }
//         this.size--
//         return slow.value
//     }

// circularLinkedList
// ____________________
// class Node{
//     constructor(value){
//         this.value=value
//         this.next=null
//     }
// }
// class linkedList{
//     constructor(value){
//         this.head=null
//         this.tail=null
//         this.size=0
//     }
//     isEmpty(){
//         return this.size==0
//     }
//     getSize(){
//         return this.size
//     }
//     append(value){
//         const node=new Node(value)
//         if(this.isEmpty()){
//             this.head=node
//             this.tail=node
//             node.next=node
//         }else{
//             this.tail.next=node
//             node.next=this.head
//             this.tail=node
//         }this.size++
//     }
//     print(value){
//         if(this.isEmpty()){
//             console.log('list is Empty')
//         }else{
//             let curr=this.head
//             let listValues=""
//             do{
//             listValues+=`${curr.value} `
//             curr=curr.next
//             }while(curr!==this.head)
//             console.log(listValues)
            
//         }
//     }
// }
// const list=new linkedList()
// list.append(10)
// list.append(20)
// list.append(30)
// list.append(40)
// list.print()