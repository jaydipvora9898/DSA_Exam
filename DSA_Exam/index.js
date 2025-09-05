// Q1 =>WAP to implements Create singly Linked list, adding a new Elements, and Delete node from singly linked list (Without any pre-defined function)
// class Node {
//     constructor(data) {
//         this.data = data;
//         this.next = null;
//     }
// }

// class SinglyLinkedList {
//     constructor() {
//         this.head = null;
//         this.size = 0;
//     }

//     append(data) {
//         let newNode = new Node(data);

//         if (!this.head) {
//             this.head = newNode;
//         } else {
//             let current = this.head;
//             while (current.next) {
//                 current = current.next;
//             }
//             current.next = newNode;
//         }

//         this.size++;
//         return this;
//     }

//     prepend(data) {
//         let newNode = new Node(data);

//         newNode.next = this.head;

//         this.head = newNode;

//         this.size++;
//         return this;
//     }

//     insertAt(data, position) {
//         if (position < 0 || position > this.size) {
//             console.error("Invalid position");
//             return this;
//         }

//         if (position === 0) {
//             return this.prepend(data);
//         }

//         if (position === this.size) {
//             return this.append(data);
//         }

//         let newNode = new Node(data);

//         let current = this.head;
//         let count = 0;
//         while (count < position - 1) {
//             current = current.next;
//             count++;
//         }

//         newNode.next = current.next;
//         current.next = newNode;

//         this.size++;
//         return this;
//     }

//     deleteValue(data) {
//         if (!this.head) {
//             console.error("List is empty");
//             return this;
//         }

//         if (this.head.data === data) {
//             this.head = this.head.next;
//             this.size--;
//             return this;
//         }

//         let current = this.head;
//         while (current.next && current.next.data !== data) {
//             current = current.next;
//         }

//         if (current.next) {
//             current.next = current.next.next;
//             this.size--;
//         } else {
//             console.error("Value not found in the list");
//         }

//         return this;
//     }

//     deleteAt(position) {
//         if (position < 0 || position >= this.size) {
//             console.error("Invalid position");
//             return this;
//         }

//         if (position === 0) {
//             this.head = this.head.next;
//             this.size--;
//             return this;
//         }

//         let current = this.head;
//         let count = 0;
//         while (count < position - 1) {
//             current = current.next;
//             count++;
//         }

//         current.next = current.next.next;
//         this.size--;
//         return this;
//     }

//     display() {
//         if (!this.head) {
//             console.log("Empty list");
//             return;
//         }

//         let current = this.head;
//         let result = "";
//         while (current) {
//             result += current.data + " -> ";
//             current = current.next;
//         }
//         result += "null";
//         console.log(result);
//     }

//     getSize() {
//         return this.size;
//     }
// }

// let list = new SinglyLinkedList();

// list.append(10);
// list.append(20);
// list.append(30);
// list.prepend(5);
// list.insertAt(15, 2);

// console.log("Original List:");
// list.display();
// console.log("Size of the list:", list.getSize());
// console.log();
// list.deleteValue(15);
// list.deleteAt(2);
// console.log("After Deletion:");
// list.display();
// console.log();
// console.log("Size of the list:", list.getSize());

// output =>
// Original List:
// 5 -> 10 -> 15 -> 20 -> 30 -> null
// Size of the list: 5

// After Deletion:
// 5 -> 10 -> 30 -> null

// Size of the list: 3


// Q2 => WAP to implements Selection Sort using JavaScript DSA without any pre-defined function.

// let arr = [5, 2, 3, 1, 6, 9, 8];
// console.log("Original array:", arr);
// function swap(arr, i, j) {
//     let temp = arr[i];
//     arr[i] = arr[j];
//     arr[j] = temp;
// }

// for (let i = 0; i < arr.length - 1; i++) {
//     let min_index = i;
//     for (let j = i + 1; j < arr.length; j++) {
//         if (arr[min_index] > arr[j]) {
//             min_index = j;
//         }
//     }
//     if (min_index !== i) {
//         swap(arr, i, min_index);
//     }
// }
// console.log("Sorted array is", arr);

// output =>
// Original array: [ 5, 2, 3, 1, 6, 9, 8 ]
// Sorted array is [ 1, 2, 3, 5, 6, 8, 9 ]


// Q3 =>WAP to implements Stack using JavaScript without any functions?

// class Stack {
//     constructor() {
//         this.data = [];
//     }

//     push(element) {
//         this.data[this.data.length] = element;
//     }

//     pop() {
//         if (this.isEmpty()) {
//             return "Stack is empty";
//         }

//         const result = this.data[this.data.length - 1];
//         this.data.length = this.data.length - 1;
//         return result;
//     }

//     peek() {
//         if (this.isEmpty()) {
//             return "Stack is empty";
//         }
//         return this.data[this.data.length - 1];
//     }

//     isEmpty() {
//         return this.data.length === 0;
//     }

//     size() {
//         return this.data.length;
//     }
// }

// // Example usage:
// console.log("Stack Implementation:");

// const stack = new Stack();
// stack.push(10);
// stack.push(20);
// stack.push(30);
// stack.push(30);
// stack.push(30);
// stack.push(30);
// stack.push(30);
// stack.push(30);
// stack.push(30);
// stack.push(30);
// stack.push(30);
// stack.push(30);
// stack.push(30);
// stack.pop();
// stack.size();
// console.log(stack.data);
// console.log(stack.size());
// console.log(stack.peek());
// console.log(stack.isEmpty());

// output =>
// Stack Implementation:
// [ 10, 20, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30 ]
// 12
// 30
// false


// Q4 => WAP to implement binary Search using JavaScript with DSA?

// let myArray = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
// let myTarget = 19 ;
// let left = 0;
// let right = myArray.length -1;

// while(true){
//     if(right < 0 || left >= myArray.length){

//         console.log("value does not found");
//         break;
//     }

//     let mid = Math.floor((left + right) / 2);

//     if(myArray[mid] == myTarget){
//         console.log("Target value is ",mid);
//         break;
//     }
//     if(myArray[mid]< myTarget){
//         left = mid +1;
//     }else{
//         right = mid -1;
//     }
// }

// output =>
// Target value is  9


// Q5 => WAP to implement Merge sort using JavaScript without any function?

// let arr = [5, 2, 3, 1, 6, 9, 8];
// function mergeSort(arr) {
//     if (arr.length <= 1) return arr;

//     const mid = Math.floor(arr.length / 2);
//     const left = mergeSort(arr.slice(0, mid));
//     const right = mergeSort(arr.slice(mid));
//     return merge(left, right);
// }
// function merge(left, right) {
//     let result = [];
//     let i = 0;
//     let j = 0;
//     while (i < left.length && j < right.length) {
//         if (left[i] < right[j]) {
//             result.push(left[i]);
//             i++;
//         } else {
//             result.push(right[j]);
//             j++;
//         }
//     }
// return result.concat(left.slice(i)).concat(right.slice(j));
// }

// console.log("Sorted array is => ", mergeSort(arr));

// output =>
//     Sorted array is =>  [ 1, 2, 3, 5, 6, 8, 9 ]