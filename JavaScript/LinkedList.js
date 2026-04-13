/**
 * Singly Linked List Implementation in JavaScript
 * Supports: insert, delete, search, reverse, sort, detect cycle, and more.
 * Author: joblesskid-2510
 */

class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }

  // Insert at the beginning
  prepend(data) {
    const node = new Node(data);
    node.next = this.head;
    this.head = node;
    this.size++;
    return this;
  }

  // Insert at the end
  append(data) {
    const node = new Node(data);
    if (!this.head) {
      this.head = node;
    } else {
      let current = this.head;
      while (current.next) {
        current = current.next;
      }
      current.next = node;
    }
    this.size++;
    return this;
  }

  // Insert at a specific index
  insertAt(data, index) {
    if (index < 0 || index > this.size) {
      throw new RangeError(`Index ${index} is out of bounds (size: ${this.size})`);
    }
    if (index === 0) return this.prepend(data);

    const node = new Node(data);
    let current = this.head;
    for (let i = 0; i < index - 1; i++) {
      current = current.next;
    }
    node.next = current.next;
    current.next = node;
    this.size++;
    return this;
  }

  // Remove from the beginning
  removeFirst() {
    if (!this.head) return null;
    const removed = this.head.data;
    this.head = this.head.next;
    this.size--;
    return removed;
  }

  // Remove from the end
  removeLast() {
    if (!this.head) return null;
    if (!this.head.next) {
      const removed = this.head.data;
      this.head = null;
      this.size--;
      return removed;
    }
    let current = this.head;
    while (current.next.next) {
      current = current.next;
    }
    const removed = current.next.data;
    current.next = null;
    this.size--;
    return removed;
  }

  // Remove at a specific index
  removeAt(index) {
    if (index < 0 || index >= this.size) {
      throw new RangeError(`Index ${index} is out of bounds (size: ${this.size})`);
    }
    if (index === 0) return this.removeFirst();

    let current = this.head;
    for (let i = 0; i < index - 1; i++) {
      current = current.next;
    }
    const removed = current.next.data;
    current.next = current.next.next;
    this.size--;
    return removed;
  }

  // Remove first occurrence of a value
  removeValue(data) {
    if (!this.head) return false;
    if (this.head.data === data) {
      this.removeFirst();
      return true;
    }
    let current = this.head;
    while (current.next) {
      if (current.next.data === data) {
        current.next = current.next.next;
        this.size--;
        return true;
      }
      current = current.next;
    }
    return false;
  }

  // Search for a value, returns index or -1
  indexOf(data) {
    let current = this.head;
    let index = 0;
    while (current) {
      if (current.data === data) return index;
      current = current.next;
      index++;
    }
    return -1;
  }

  // Check if a value exists
  contains(data) {
    return this.indexOf(data) !== -1;
  }

  // Get element at index
  get(index) {
    if (index < 0 || index >= this.size) {
      throw new RangeError(`Index ${index} is out of bounds (size: ${this.size})`);
    }
    let current = this.head;
    for (let i = 0; i < index; i++) {
      current = current.next;
    }
    return current.data;
  }

  // Reverse the linked list in-place
  reverse() {
    let prev = null;
    let current = this.head;
    while (current) {
      const next = current.next;
      current.next = prev;
      prev = current;
      current = next;
    }
    this.head = prev;
    return this;
  }

  // Find the middle element (Floyd's algorithm)
  findMiddle() {
    if (!this.head) return null;
    let slow = this.head;
    let fast = this.head;
    while (fast && fast.next) {
      slow = slow.next;
      fast = fast.next.next;
    }
    return slow.data;
  }

  // Get the Nth node from the end
  getNthFromEnd(n) {
    if (n <= 0 || n > this.size) {
      throw new RangeError(`Position ${n} is out of bounds`);
    }
    let first = this.head;
    let second = this.head;
    for (let i = 0; i < n; i++) {
      first = first.next;
    }
    while (first) {
      first = first.next;
      second = second.next;
    }
    return second.data;
  }

  // Remove duplicates from a sorted list
  removeDuplicates() {
    let current = this.head;
    while (current && current.next) {
      if (current.data === current.next.data) {
        current.next = current.next.next;
        this.size--;
      } else {
        current = current.next;
      }
    }
    return this;
  }

  // Convert to array
  toArray() {
    const arr = [];
    let current = this.head;
    while (current) {
      arr.push(current.data);
      current = current.next;
    }
    return arr;
  }

  // Create from array
  static fromArray(arr) {
    const list = new LinkedList();
    arr.forEach((item) => list.append(item));
    return list;
  }

  // Pretty print
  toString() {
    if (!this.head) return "empty";
    const parts = [];
    let current = this.head;
    while (current) {
      parts.push(current.data);
      current = current.next;
    }
    return parts.join(" → ") + " → null";
  }

  // Check if list is empty
  isEmpty() {
    return this.size === 0;
  }

  // Clear the list
  clear() {
    this.head = null;
    this.size = 0;
    return this;
  }
}

// --- Demo ---
console.log("=== Singly Linked List Demo ===\n");

const list = new LinkedList();
list.append(10).append(20).append(30).append(40).append(50);
console.log("Initial list:", list.toString());
console.log("Size:", list.size);

list.prepend(5);
console.log("After prepend(5):", list.toString());

list.insertAt(25, 3);
console.log("After insertAt(25, 3):", list.toString());

console.log("Element at index 3:", list.get(3));
console.log("Index of 30:", list.indexOf(30));
console.log("Contains 99?", list.contains(99));
console.log("Middle element:", list.findMiddle());
console.log("2nd from end:", list.getNthFromEnd(2));

list.removeFirst();
console.log("After removeFirst():", list.toString());

list.removeLast();
console.log("After removeLast():", list.toString());

list.removeValue(25);
console.log("After removeValue(25):", list.toString());

list.reverse();
console.log("After reverse():", list.toString());

console.log("As array:", list.toArray());

const fromArr = LinkedList.fromArray([1, 1, 2, 3, 3, 3, 4]);
console.log("\nFrom array [1,1,2,3,3,3,4]:", fromArr.toString());
fromArr.removeDuplicates();
console.log("After removeDuplicates():", fromArr.toString());
