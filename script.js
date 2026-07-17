// DSA Topics Data with Code Examples
const dsaTopics = [
    { 
        name: "Linked Lists", 
        category: "Data Structure", 
        description: "Dynamic data structure with nodes connected via pointers",
        timeComplexity: "Insert at Start: O(1), Insert at End: O(n), Delete: O(n), Search: O(n)",
        spaceComplexity: "O(n)",
        code: `// Node class
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

// LinkedList class
class LinkedList {
    constructor() {
        this.head = null;
    }
    
    // Add node at end
    append(data) {
        let newNode = new Node(data);
        if(!this.head) {
            this.head = newNode;
            return;
        }
        let current = this.head;
        while(current.next) {
            current = current.next;
        }
        current.next = newNode;
    }
    
    // Display list
    display() {
        let current = this.head;
        while(current) {
            console.log(current.data);
            current = current.next;
        }
    }
}

let list = new LinkedList();
list.append(1);
list.append(2);
list.append(3);
list.display();`,
        example: `<div class="example-box">
            <h3>Example: Linked List</h3>
            <p><strong>Creating a linked list with 3 nodes:</strong></p>
            <div style="display: flex; align-items: center; gap: 10px; margin: 15px 0;">
                <div class="array-item">1</div>
                <span style="font-size: 24px;">→</span>
                <div class="array-item">2</div>
                <span style="font-size: 24px;">→</span>
                <div class="array-item">3</div>
                <span style="font-size: 24px;">→</span>
                <div style="padding: 10px;">null</div>
            </div>
            <p><strong>After appending 4:</strong></p>
            <div style="display: flex; align-items: center; gap: 10px; margin: 15px 0;">
                <div class="array-item">1</div>
                <span style="font-size: 24px;">→</span>
                <div class="array-item">2</div>
                <span style="font-size: 24px;">→</span>
                <div class="array-item">3</div>
                <span style="font-size: 24px;">→</span>
                <div class="array-item highlight">4</div>
                <span style="font-size: 24px;">→</span>
                <div style="padding: 10px;">null</div>
            </div>
        </div>`
    },
    { 
        name: "Stacks", 
        category: "Data Structure", 
        description: "LIFO (Last In First Out) data structure",
        timeComplexity: "Push: O(1), Pop: O(1), Peek: O(1), Search: O(n)",
        spaceComplexity: "O(n)",
        code: `// Stack Implementation
class Stack {
    constructor() {
        this.items = [];
    }
    
    // Push element
    push(element) {
        this.items.push(element);
    }
    
    // Pop element
    pop() {
        if(this.isEmpty()) return "Stack is empty";
        return this.items.pop();
    }
    
    // Peek top element
    peek() {
        return this.items[this.items.length - 1];
    }
    
    // Check if empty
    isEmpty() {
        return this.items.length === 0;
    }
    
    // Get size
    size() {
        return this.items.length;
    }
}

let stack = new Stack();
stack.push(10);
stack.push(20);
stack.push(30);
console.log(stack.pop()); // 30
console.log(stack.peek()); // 20`,
        example: `<div class="example-box">
            <h3>Example: Stack (LIFO)</h3>
            <p><strong>Push operations:</strong></p>
            <div style="display: flex; flex-direction: column-reverse; gap: 5px; width: 100px; margin: 15px 0;">
                <div class="array-item" style="width: 100px;">10</div>
                <div class="array-item" style="width: 100px;">20</div>
                <div class="array-item highlight" style="width: 100px;">30 ← Top</div>
            </div>
            <p><strong>After pop():</strong></p>
            <div style="display: flex; flex-direction: column-reverse; gap: 5px; width: 100px; margin: 15px 0;">
                <div class="array-item" style="width: 100px;">10</div>
                <div class="array-item highlight" style="width: 100px;">20 ← Top</div>
            </div>
            <p>Popped: 30</p>
        </div>`
    },
    { 
        name: "Queues", 
        category: "Data Structure", 
        description: "FIFO (First In First Out) data structure",
        timeComplexity: "Enqueue: O(1), Dequeue: O(1), Peek: O(1), Search: O(n)",
        spaceComplexity: "O(n)",
        code: `// Queue Implementation
class Queue {
    constructor() {
        this.items = [];
    }
    
    // Add element
    enqueue(element) {
        this.items.push(element);
    }
    
    // Remove element
    dequeue() {
        if(this.isEmpty()) return "Queue is empty";
        return this.items.shift();
    }
    
    // Get front element
    front() {
        return this.items[0];
    }
    
    // Check if empty
    isEmpty() {
        return this.items.length === 0;
    }
    
    // Get size
    size() {
        return this.items.length;
    }
}

let queue = new Queue();
queue.enqueue(1);
queue.enqueue(2);
queue.enqueue(3);
console.log(queue.dequeue()); // 1
console.log(queue.front()); // 2`,
        example: `<div class="example-box">
            <h3>Example: Queue (FIFO)</h3>
            <p><strong>Enqueue operations:</strong></p>
            <div style="display: flex; gap: 10px; margin: 15px 0;">
                <div style="padding: 10px;">Front →</div>
                <div class="array-item">1</div>
                <div class="array-item">2</div>
                <div class="array-item highlight">3</div>
                <div style="padding: 10px;">← Rear</div>
            </div>
            <p><strong>After dequeue():</strong></p>
            <div style="display: flex; gap: 10px; margin: 15px 0;">
                <div style="padding: 10px;">Front →</div>
                <div class="array-item highlight">2</div>
                <div class="array-item">3</div>
                <div style="padding: 10px;">← Rear</div>
            </div>
            <p>Dequeued: 1</p>
        </div>`
    },
    { 
        name: "Binary Search", 
        category: "Algorithm", 
        description: "Efficient search algorithm for sorted arrays",
        timeComplexity: "Best: O(1), Average: O(log n), Worst: O(log n)",
        spaceComplexity: "Iterative: O(1), Recursive: O(log n)",
        code: `// Binary Search - Iterative
function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    
    while(left <= right) {
        let mid = Math.floor((left + right) / 2);
        
        if(arr[mid] === target) {
            return mid;
        }
        else if(arr[mid] < target) {
            left = mid + 1;
        }
        else {
            right = mid - 1;
        }
    }
    return -1;
}

// Binary Search - Recursive
function binarySearchRecursive(arr, target, left = 0, right = arr.length - 1) {
    if(left > right) return -1;
    
    let mid = Math.floor((left + right) / 2);
    
    if(arr[mid] === target) return mid;
    if(arr[mid] < target) {
        return binarySearchRecursive(arr, target, mid + 1, right);
    }
    return binarySearchRecursive(arr, target, left, mid - 1);
}

let arr = [1, 3, 5, 7, 9, 11];
console.log(binarySearch(arr, 7)); // 3`,
        example: `<div class="example-box">
            <h3>Example: Binary Search for 7</h3>
            <p><strong>Array:</strong> [1, 3, 5, 7, 9, 11]</p>
            <p><strong>Step 1:</strong> Check middle (5)</p>
            <div class="visual-array">
                <div class="array-item">1</div>
                <div class="array-item">3</div>
                <div class="array-item highlight">5</div>
                <div class="array-item">7</div>
                <div class="array-item">9</div>
                <div class="array-item">11</div>
            </div>
            <p>5 < 7, search right half</p>
            <p><strong>Step 2:</strong> Check middle (9)</p>
            <div class="visual-array">
                <div class="array-item" style="opacity: 0.3">1</div>
                <div class="array-item" style="opacity: 0.3">3</div>
                <div class="array-item" style="opacity: 0.3">5</div>
                <div class="array-item">7</div>
                <div class="array-item highlight">9</div>
                <div class="array-item">11</div>
            </div>
            <p>9 > 7, search left half</p>
            <p><strong>Step 3:</strong> Found at index 3!</p>
            <div class="visual-array">
                <div class="array-item" style="opacity: 0.3">1</div>
                <div class="array-item" style="opacity: 0.3">3</div>
                <div class="array-item" style="opacity: 0.3">5</div>
                <div class="array-item highlight">7 ✓</div>
                <div class="array-item" style="opacity: 0.3">9</div>
                <div class="array-item" style="opacity: 0.3">11</div>
            </div>
        </div>`
    },
    { 
        name: "Bubble Sort", 
        category: "Algorithm", 
        description: "Simple sorting algorithm that repeatedly swaps adjacent elements",
        timeComplexity: "Best: O(n), Average: O(n²), Worst: O(n²)",
        spaceComplexity: "O(1)",
        code: `// Bubble Sort
function bubbleSort(arr) {
    for(let i = 0; i < arr.length; i++) {
        for(let j = 0; j < arr.length - i - 1; j++) {
            if(arr[j] > arr[j + 1]) {
                // Swap elements
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            }
        }
    }
    return arr;
}

let arr = [64, 34, 25, 12, 22];
console.log(bubbleSort(arr));
// Output: [12, 22, 25, 34, 64]`,
        example: `<div class="example-box">
            <h3>Example: Bubble Sort</h3>
            <p><strong>Initial Array:</strong></p>
            <div class="visual-array">
                <div class="array-item">64</div>
                <div class="array-item">34</div>
                <div class="array-item">25</div>
                <div class="array-item">12</div>
                <div class="array-item">22</div>
            </div>
            <p><strong>Pass 1:</strong> Largest element bubbles to end</p>
            <div class="visual-array">
                <div class="array-item">34</div>
                <div class="array-item">25</div>
                <div class="array-item">12</div>
                <div class="array-item">22</div>
                <div class="array-item highlight">64</div>
            </div>
            <p><strong>Pass 2:</strong></p>
            <div class="visual-array">
                <div class="array-item">25</div>
                <div class="array-item">12</div>
                <div class="array-item">22</div>
                <div class="array-item highlight">34</div>
                <div class="array-item" style="background: #4caf50; color: white;">64</div>
            </div>
            <p><strong>Final Sorted Array:</strong></p>
            <div class="visual-array">
                <div class="array-item highlight">12</div>
                <div class="array-item highlight">22</div>
                <div class="array-item highlight">25</div>
                <div class="array-item highlight">34</div>
                <div class="array-item highlight">64</div>
            </div>
        </div>`
    },
    { 
        name: "Insertion Sort", 
        category: "Algorithm", 
        description: "Builds sorted array one element at a time",
        timeComplexity: "Best: O(n), Average: O(n²), Worst: O(n²)",
        spaceComplexity: "O(1)",
        code: `// Insertion Sort
function insertionSort(arr) {
    for(let i = 1; i < arr.length; i++) {
        let key = arr[i];
        let j = i - 1;
        
        // Move elements greater than key one position ahead
        while(j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
    return arr;
}

let arr = [12, 11, 13, 5, 6];
console.log(insertionSort(arr));
// Output: [5, 6, 11, 12, 13]`,
        example: `<div class="example-box">
            <h3>Example: Insertion Sort</h3>
            <p><strong>Initial Array:</strong></p>
            <div class="visual-array">
                <div class="array-item">12</div>
                <div class="array-item">11</div>
                <div class="array-item">13</div>
                <div class="array-item">5</div>
                <div class="array-item">6</div>
            </div>
            <p><strong>Step 1:</strong> Insert 11 in sorted position</p>
            <div class="visual-array">
                <div class="array-item highlight">11</div>
                <div class="array-item highlight">12</div>
                <div class="array-item">13</div>
                <div class="array-item">5</div>
                <div class="array-item">6</div>
            </div>
            <p><strong>Step 2:</strong> 13 is already in place</p>
            <div class="visual-array">
                <div class="array-item highlight">11</div>
                <div class="array-item highlight">12</div>
                <div class="array-item highlight">13</div>
                <div class="array-item">5</div>
                <div class="array-item">6</div>
            </div>
            <p><strong>Final Sorted Array:</strong></p>
            <div class="visual-array">
                <div class="array-item highlight">5</div>
                <div class="array-item highlight">6</div>
                <div class="array-item highlight">11</div>
                <div class="array-item highlight">12</div>
                <div class="array-item highlight">13</div>
            </div>
        </div>`
    },
    { 
        name: "Selection Sort", 
        category: "Algorithm", 
        description: "Selects minimum element and places it at beginning",
        timeComplexity: "Best: O(n²), Average: O(n²), Worst: O(n²)",
        spaceComplexity: "O(1)",
        code: `// Selection Sort
function selectionSort(arr) {
    for(let i = 0; i < arr.length; i++) {
        let minIdx = i;
        
        // Find minimum element in unsorted part
        for(let j = i + 1; j < arr.length; j++) {
            if(arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        
        // Swap minimum with first unsorted element
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
    }
    return arr;
}

let arr = [64, 25, 12, 22, 11];
console.log(selectionSort(arr));
// Output: [11, 12, 22, 25, 64]`,
        example: `<div class="example-box">
            <h3>Example: Selection Sort</h3>
            <p><strong>Initial Array:</strong></p>
            <div class="visual-array">
                <div class="array-item">64</div>
                <div class="array-item">25</div>
                <div class="array-item">12</div>
                <div class="array-item">22</div>
                <div class="array-item">11</div>
            </div>
            <p><strong>Step 1:</strong> Find minimum (11) and swap with first</p>
            <div class="visual-array">
                <div class="array-item highlight">11</div>
                <div class="array-item">25</div>
                <div class="array-item">12</div>
                <div class="array-item">22</div>
                <div class="array-item">64</div>
            </div>
            <p><strong>Step 2:</strong> Find minimum (12) in remaining</p>
            <div class="visual-array">
                <div class="array-item" style="background: #4caf50; color: white;">11</div>
                <div class="array-item highlight">12</div>
                <div class="array-item">25</div>
                <div class="array-item">22</div>
                <div class="array-item">64</div>
            </div>
            <p><strong>Final Sorted Array:</strong></p>
            <div class="visual-array">
                <div class="array-item highlight">11</div>
                <div class="array-item highlight">12</div>
                <div class="array-item highlight">22</div>
                <div class="array-item highlight">25</div>
                <div class="array-item highlight">64</div>
            </div>
        </div>`
    },
    { 
        name: "Binary Trees", 
        category: "Data Structure", 
        description: "Hierarchical data structure with root and child nodes",
        timeComplexity: "Insert: O(n), Search: O(n), Traversal: O(n)",
        spaceComplexity: "O(n)",
        code: `// Binary Tree Node
class TreeNode {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

// Binary Tree
class BinaryTree {
    constructor() {
        this.root = null;
    }
    
    // Insert node
    insert(value) {
        const newNode = new TreeNode(value);
        if (!this.root) {
            this.root = newNode;
            return;
        }
        
        const queue = [this.root];
        while (queue.length > 0) {
            const current = queue.shift();
            
            if (!current.left) {
                current.left = newNode;
                return;
            } else {
                queue.push(current.left);
            }
            
            if (!current.right) {
                current.right = newNode;
                return;
            } else {
                queue.push(current.right);
            }
        }
    }
    
    // Inorder Traversal (Left, Root, Right)
    inorder(node = this.root, result = []) {
        if (node) {
            this.inorder(node.left, result);
            result.push(node.value);
            this.inorder(node.right, result);
        }
        return result;
    }
    
    // Preorder Traversal (Root, Left, Right)
    preorder(node = this.root, result = []) {
        if (node) {
            result.push(node.value);
            this.preorder(node.left, result);
            this.preorder(node.right, result);
        }
        return result;
    }
    
    // Postorder Traversal (Left, Right, Root)
    postorder(node = this.root, result = []) {
        if (node) {
            this.postorder(node.left, result);
            this.postorder(node.right, result);
            result.push(node.value);
        }
        return result;
    }
}

let tree = new BinaryTree();
tree.insert(1);
tree.insert(2);
tree.insert(3);
tree.insert(4);
tree.insert(5);
console.log(tree.inorder()); // [4, 2, 5, 1, 3]`,
        example: `<div class="example-box">
            <h3>Example: Binary Tree</h3>
            <p><strong>Tree Structure:</strong></p>
            <pre style="color: #06b6d4; font-family: monospace; line-height: 1.8;">
       1
      / \\
     2   3
    / \\
   4   5
            </pre>
            <p><strong>Traversals:</strong></p>
            <p>Inorder (L-Root-R): 4, 2, 5, 1, 3</p>
            <p>Preorder (Root-L-R): 1, 2, 4, 5, 3</p>
            <p>Postorder (L-R-Root): 4, 5, 2, 3, 1</p>
        </div>`
    }
];

let currentTopics = [...dsaTopics];
let currentUser = null;

// Check if user is logged in
window.onload = function() {
    const user = localStorage.getItem('currentUser');
    if (user) {
        currentUser = JSON.parse(user);
        showHome();
    }
};

// Auth Functions
function showSignup() {
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('signupForm').classList.remove('hidden');
}

function showLogin() {
    document.getElementById('signupForm').classList.add('hidden');
    document.getElementById('loginForm').classList.remove('hidden');
}

// Validation Functions
function clearErrors() {
    document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
}

function validateName(name) {
    if (!name || name.trim().length < 3) {
        return 'Name must be at least 3 characters';
    }
    if (name.length > 50) {
        return 'Name cannot exceed 50 characters';
    }
    if (!/^[a-zA-Z\s]+$/.test(name)) {
        return 'Name can only contain letters and spaces';
    }
    return null;
}

function validateEmail(email) {
    if (!email) {
        return 'Email is required';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return 'Please enter a valid email address';
    }
    return null;
}

function validateDob(dob) {
    if (!dob) {
        return 'Date of birth is required';
    }
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    
    if (age < 13) {
        return 'You must be at least 13 years old';
    }
    if (age > 120) {
        return 'Please enter a valid date of birth';
    }
    return null;
}

function validateCnic(cnic) {
    if (!cnic) {
        return 'CNIC is required';
    }
    const cnicRegex = /^\d{5}-\d{7}-\d{1}$/;
    if (!cnicRegex.test(cnic)) {
        return 'CNIC must be in format: 12345-1234567-1';
    }
    return null;
}

function validatePhone(phone) {
    if (!phone) {
        return 'Phone number is required';
    }
    const phoneRegex = /^03\d{9}$/;
    if (!phoneRegex.test(phone)) {
        return 'Phone must be 11 digits starting with 03';
    }
    return null;
}

function validatePassword(password) {
    if (!password) {
        return 'Password is required';
    }
    if (password.length < 8) {
        return 'Password must be at least 8 characters';
    }
    if (!/[A-Z]/.test(password)) {
        return 'Password must contain at least one uppercase letter';
    }
    if (!/[a-z]/.test(password)) {
        return 'Password must contain at least one lowercase letter';
    }
    if (!/[0-9]/.test(password)) {
        return 'Password must contain at least one number';
    }
    return null;
}

function validateConfirmPassword(password, confirmPassword) {
    if (!confirmPassword) {
        return 'Please confirm your password';
    }
    if (password !== confirmPassword) {
        return 'Passwords do not match';
    }
    return null;
}

// Auto-format CNIC input
document.addEventListener('DOMContentLoaded', function() {
    const cnicInput = document.getElementById('signupCnic');
    if (cnicInput) {
        cnicInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 5) {
                value = value.slice(0, 5) + '-' + value.slice(5);
            }
            if (value.length > 13) {
                value = value.slice(0, 13) + '-' + value.slice(13);
            }
            e.target.value = value.slice(0, 15);
        });
    }
});

function signup() {
    clearErrors();
    
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const dob = document.getElementById('signupDob').value;
    const cnic = document.getElementById('signupCnic').value.trim();
    const phone = document.getElementById('signupPhone').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;

    let hasError = false;

    const nameError = validateName(name);
    if (nameError) {
        document.getElementById('nameError').textContent = nameError;
        hasError = true;
    }

    const emailError = validateEmail(email);
    if (emailError) {
        document.getElementById('emailError').textContent = emailError;
        hasError = true;
    }

    const dobError = validateDob(dob);
    if (dobError) {
        document.getElementById('dobError').textContent = dobError;
        hasError = true;
    }

    const cnicError = validateCnic(cnic);
    if (cnicError) {
        document.getElementById('cnicError').textContent = cnicError;
        hasError = true;
    }

    const phoneError = validatePhone(phone);
    if (phoneError) {
        document.getElementById('phoneError').textContent = phoneError;
        hasError = true;
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
        document.getElementById('passwordError').textContent = passwordError;
        hasError = true;
    }

    const confirmPasswordError = validateConfirmPassword(password, confirmPassword);
    if (confirmPasswordError) {
        document.getElementById('confirmPasswordError').textContent = confirmPasswordError;
        hasError = true;
    }

    if (hasError) {
        return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (users.find(u => u.email === email)) {
        document.getElementById('emailError').textContent = 'User with this email already exists';
        return;
    }

    if (users.find(u => u.cnic === cnic)) {
        document.getElementById('cnicError').textContent = 'User with this CNIC already exists';
        return;
    }

    const newUser = { name, email, dob, cnic, phone, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    
    currentUser = newUser;
    showHome();
}

function login() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    if (!email || !password) {
        alert('Please fill all fields');
        return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        alert('Invalid credentials');
        return;
    }

    localStorage.setItem('currentUser', JSON.stringify(user));
    currentUser = user;
    showHome();
}

function logout() {
    localStorage.removeItem('currentUser');
    currentUser = null;
    document.getElementById('homeContainer').classList.add('hidden');
    document.getElementById('authContainer').classList.remove('hidden');
    showLogin();
}

function showHome() {
    document.getElementById('authContainer').classList.add('hidden');
    document.getElementById('homeContainer').classList.remove('hidden');
    
    // Set user name and email in header
    if (currentUser) {
        document.getElementById('userName').textContent = currentUser.name;
        document.getElementById('userNameDropdown').textContent = currentUser.name;
        document.getElementById('userEmail').textContent = currentUser.email;
    }
    
    displayTopics(currentTopics);
}

function toggleDropdown() {
    const dropdown = document.getElementById('dropdownMenu');
    dropdown.classList.toggle('hidden');
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const userMenu = document.querySelector('.user-menu');
    const dropdown = document.getElementById('dropdownMenu');
    
    if (userMenu && dropdown && !userMenu.contains(event.target)) {
        dropdown.classList.add('hidden');
    }
});

function displayTopics(topics) {
    const grid = document.getElementById('topicsGrid');
    grid.innerHTML = '';

    topics.forEach(topic => {
        const card = document.createElement('div');
        card.className = 'topic-card';
        card.onclick = () => showTopicDetail(topic);
        card.innerHTML = `
            <h3>${topic.name}</h3>
            <span class="category">${topic.category}</span>
            <p>${topic.description}</p>
        `;
        grid.appendChild(card);
    });
}

let currentTopic = null;

function showTopicDetail(topic) {
    currentTopic = topic;
    document.getElementById('homeContainer').classList.add('hidden');
    document.getElementById('detailContainer').classList.remove('hidden');
    
    document.getElementById('topicTitle').textContent = topic.name;
    document.getElementById('topicCategory').textContent = topic.category;
    document.getElementById('topicDescription').textContent = topic.description;
    document.getElementById('topicCode').textContent = topic.code;
    
    // Display complexity
    document.getElementById('timeComplexity').textContent = topic.timeComplexity || 'N/A';
    document.getElementById('spaceComplexity').textContent = topic.spaceComplexity || 'N/A';
    
    // Show interactive section for sorting algorithms
    const sortingAlgorithms = ['Bubble Sort', 'Insertion Sort', 'Selection Sort'];
    const interactiveSection = document.getElementById('interactiveSection');
    const searchSection = document.getElementById('searchSection');
    const linkedListSection = document.getElementById('linkedListSection');
    const queueSection = document.getElementById('queueSection');
    const stackSection = document.getElementById('stackSection');
    const treeSection = document.getElementById('treeSection');
    
    if (sortingAlgorithms.includes(topic.name)) {
        interactiveSection.classList.remove('hidden');
        searchSection.classList.add('hidden');
        linkedListSection.classList.add('hidden');
        queueSection.classList.add('hidden');
        stackSection.classList.add('hidden');
        treeSection.classList.add('hidden');
        document.getElementById('userArrayInput').value = '';
        document.getElementById('sortingVisualization').innerHTML = '';
    } else if (topic.name === 'Binary Search') {
        searchSection.classList.remove('hidden');
        interactiveSection.classList.add('hidden');
        linkedListSection.classList.add('hidden');
        queueSection.classList.add('hidden');
        stackSection.classList.add('hidden');
        treeSection.classList.add('hidden');
        document.getElementById('searchArrayInput').value = '';
        document.getElementById('searchTargetInput').value = '';
        document.getElementById('searchVisualization').innerHTML = '';
    } else if (topic.name === 'Linked Lists') {
        linkedListSection.classList.remove('hidden');
        interactiveSection.classList.add('hidden');
        searchSection.classList.add('hidden');
        queueSection.classList.add('hidden');
        stackSection.classList.add('hidden');
        treeSection.classList.add('hidden');
        initializeLinkedList();
    } else if (topic.name === 'Queues') {
        queueSection.classList.remove('hidden');
        interactiveSection.classList.add('hidden');
        searchSection.classList.add('hidden');
        linkedListSection.classList.add('hidden');
        stackSection.classList.add('hidden');
        treeSection.classList.add('hidden');
        initializeQueue();
    } else if (topic.name === 'Stacks') {
        stackSection.classList.remove('hidden');
        interactiveSection.classList.add('hidden');
        searchSection.classList.add('hidden');
        linkedListSection.classList.add('hidden');
        queueSection.classList.add('hidden');
        treeSection.classList.add('hidden');
        initializeStack();
    } else if (topic.name === 'Binary Trees') {
        treeSection.classList.remove('hidden');
        interactiveSection.classList.add('hidden');
        searchSection.classList.add('hidden');
        linkedListSection.classList.add('hidden');
        queueSection.classList.add('hidden');
        stackSection.classList.add('hidden');
        initializeTree();
    } else {
        interactiveSection.classList.add('hidden');
        searchSection.classList.add('hidden');
        linkedListSection.classList.add('hidden');
        queueSection.classList.add('hidden');
        stackSection.classList.add('hidden');
        treeSection.classList.add('hidden');
    }
}

function backToHome() {
    document.getElementById('detailContainer').classList.add('hidden');
    document.getElementById('homeContainer').classList.remove('hidden');
}

function searchTopics() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const resultsDiv = document.getElementById('searchResults');

    if (!searchTerm) {
        resultsDiv.classList.add('empty');
        resultsDiv.innerHTML = '';
        currentTopics = [...dsaTopics];
        sortTopics();
        return;
    }

    currentTopics = dsaTopics.filter(topic => 
        topic.name.toLowerCase().includes(searchTerm) ||
        topic.category.toLowerCase().includes(searchTerm) ||
        topic.description.toLowerCase().includes(searchTerm)
    );

    resultsDiv.classList.remove('empty');
    resultsDiv.innerHTML = `<h3>Search Results for "${searchTerm}"</h3><p>Found ${currentTopics.length} topics</p>`;
    
    sortTopics();
}

function sortTopics() {
    const sortBy = document.getElementById('sortSelect').value;

    const sorted = [...currentTopics].sort((a, b) => {
        if (sortBy === 'name') {
            return a.name.localeCompare(b.name);
        } else if (sortBy === 'category') {
            return a.category.localeCompare(b.category);
        }
        return 0;
    });

    displayTopics(sorted);
}


// Interactive Sorting Functions
function runSorting() {
    const input = document.getElementById('userArrayInput').value.trim();
    
    if (!input) {
        alert('Please enter some numbers!');
        return;
    }
    
    // Parse input
    const arr = input.split(',').map(num => {
        const parsed = parseInt(num.trim());
        if (isNaN(parsed)) {
            return null;
        }
        return parsed;
    });
    
    if (arr.includes(null)) {
        alert('Please enter valid numbers only!');
        return;
    }
    
    if (arr.length < 2) {
        alert('Please enter at least 2 numbers!');
        return;
    }
    
    if (arr.length > 10) {
        alert('Please enter maximum 10 numbers for better visualization!');
        return;
    }
    
    // Run appropriate sorting algorithm
    const visualization = document.getElementById('sortingVisualization');
    visualization.innerHTML = '<h3>Sorting Steps:</h3>';
    
    if (currentTopic.name === 'Bubble Sort') {
        visualizeBubbleSort([...arr], visualization);
    } else if (currentTopic.name === 'Insertion Sort') {
        visualizeInsertionSort([...arr], visualization);
    } else if (currentTopic.name === 'Selection Sort') {
        visualizeSelectionSort([...arr], visualization);
    }
}

function createArrayVisualization(arr, highlightIndices = [], sortedIndices = []) {
    let html = '<div class="visual-array">';
    arr.forEach((num, idx) => {
        let className = 'array-item';
        if (sortedIndices.includes(idx)) {
            className += ' sorted';
        } else if (highlightIndices.includes(idx)) {
            className += ' highlight';
        }
        html += `<div class="${className}">${num}</div>`;
    });
    html += '</div>';
    return html;
}

function visualizeBubbleSort(arr, container) {
    const steps = [];
    const n = arr.length;
    
    steps.push({
        arr: [...arr],
        description: 'Initial Array',
        highlight: [],
        sorted: []
    });
    
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                steps.push({
                    arr: [...arr],
                    description: `Swapped ${arr[j + 1]} and ${arr[j]}`,
                    highlight: [j, j + 1],
                    sorted: Array.from({length: i}, (_, k) => n - 1 - k)
                });
            }
        }
    }
    
    steps.push({
        arr: [...arr],
        description: 'Sorted Array!',
        highlight: [],
        sorted: Array.from({length: n}, (_, k) => k)
    });
    
    displaySteps(steps, container);
}

function visualizeInsertionSort(arr, container) {
    const steps = [];
    const n = arr.length;
    
    steps.push({
        arr: [...arr],
        description: 'Initial Array',
        highlight: [],
        sorted: [0]
    });
    
    for (let i = 1; i < n; i++) {
        let key = arr[i];
        let j = i - 1;
        
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
        
        steps.push({
            arr: [...arr],
            description: `Inserted ${key} at correct position`,
            highlight: [j + 1],
            sorted: Array.from({length: i + 1}, (_, k) => k)
        });
    }
    
    steps.push({
        arr: [...arr],
        description: 'Sorted Array!',
        highlight: [],
        sorted: Array.from({length: n}, (_, k) => k)
    });
    
    displaySteps(steps, container);
}

function visualizeSelectionSort(arr, container) {
    const steps = [];
    const n = arr.length;
    
    steps.push({
        arr: [...arr],
        description: 'Initial Array',
        highlight: [],
        sorted: []
    });
    
    for (let i = 0; i < n; i++) {
        let minIdx = i;
        
        for (let j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        
        if (minIdx !== i) {
            [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
            steps.push({
                arr: [...arr],
                description: `Found minimum ${arr[i]} and placed at position ${i}`,
                highlight: [i],
                sorted: Array.from({length: i + 1}, (_, k) => k)
            });
        } else {
            steps.push({
                arr: [...arr],
                description: `${arr[i]} already at correct position`,
                highlight: [i],
                sorted: Array.from({length: i + 1}, (_, k) => k)
            });
        }
    }
    
    steps.push({
        arr: [...arr],
        description: 'Sorted Array!',
        highlight: [],
        sorted: Array.from({length: n}, (_, k) => k)
    });
    
    displaySteps(steps, container);
}

function displaySteps(steps, container) {
    steps.forEach((step, index) => {
        const stepDiv = document.createElement('div');
        stepDiv.className = 'sorting-step';
        stepDiv.innerHTML = `
            <p><strong>Step ${index}:</strong> ${step.description}</p>
            ${createArrayVisualization(step.arr, step.highlight, step.sorted)}
        `;
        container.appendChild(stepDiv);
    });
}


// Binary Search Interactive Function
function runBinarySearch() {
    const arrayInput = document.getElementById('searchArrayInput').value.trim();
    const targetInput = document.getElementById('searchTargetInput').value.trim();
    
    if (!arrayInput || !targetInput) {
        alert('Please enter both array and target number!');
        return;
    }
    
    // Parse input
    const arr = arrayInput.split(',').map(num => {
        const parsed = parseInt(num.trim());
        if (isNaN(parsed)) {
            return null;
        }
        return parsed;
    });
    
    if (arr.includes(null)) {
        alert('Please enter valid numbers only!');
        return;
    }
    
    const target = parseInt(targetInput);
    if (isNaN(target)) {
        alert('Please enter a valid target number!');
        return;
    }
    
    if (arr.length < 2) {
        alert('Please enter at least 2 numbers!');
        return;
    }
    
    if (arr.length > 15) {
        alert('Please enter maximum 15 numbers for better visualization!');
        return;
    }
    
    // Check if array is sorted
    const isSorted = arr.every((val, i, arr) => i === 0 || arr[i - 1] <= val);
    if (!isSorted) {
        alert('Array must be sorted for Binary Search! Please enter numbers in ascending order.');
        return;
    }
    
    // Run binary search with visualization
    const visualization = document.getElementById('searchVisualization');
    visualization.innerHTML = '<h3>Search Steps:</h3>';
    
    visualizeBinarySearch(arr, target, visualization);
}

function visualizeBinarySearch(arr, target, container) {
    const steps = [];
    let left = 0;
    let right = arr.length - 1;
    let found = false;
    let foundIndex = -1;
    
    steps.push({
        arr: [...arr],
        description: `Searching for ${target} in array`,
        highlight: [],
        left: left,
        right: right,
        mid: -1
    });
    
    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        
        steps.push({
            arr: [...arr],
            description: `Check middle element at index ${mid}: ${arr[mid]}`,
            highlight: [mid],
            left: left,
            right: right,
            mid: mid
        });
        
        if (arr[mid] === target) {
            found = true;
            foundIndex = mid;
            steps.push({
                arr: [...arr],
                description: `Found ${target} at index ${mid}! ✓`,
                highlight: [mid],
                left: left,
                right: right,
                mid: mid,
                found: true
            });
            break;
        } else if (arr[mid] < target) {
            steps.push({
                arr: [...arr],
                description: `${arr[mid]} < ${target}, search right half`,
                highlight: [mid],
                left: left,
                right: right,
                mid: mid
            });
            left = mid + 1;
        } else {
            steps.push({
                arr: [...arr],
                description: `${arr[mid]} > ${target}, search left half`,
                highlight: [mid],
                left: left,
                right: right,
                mid: mid
            });
            right = mid - 1;
        }
    }
    
    if (!found) {
        steps.push({
            arr: [...arr],
            description: `${target} not found in array ✗`,
            highlight: [],
            left: left,
            right: right,
            mid: -1
        });
    }
    
    displaySearchSteps(steps, container);
}

function displaySearchSteps(steps, container) {
    steps.forEach((step, index) => {
        const stepDiv = document.createElement('div');
        stepDiv.className = 'sorting-step';
        
        let html = `<p><strong>Step ${index}:</strong> ${step.description}</p>`;
        html += '<div class="visual-array">';
        
        step.arr.forEach((num, idx) => {
            let className = 'array-item';
            
            if (step.found && step.highlight.includes(idx)) {
                className += ' sorted'; // Green for found
            } else if (step.highlight.includes(idx)) {
                className += ' highlight'; // Yellow for checking
            } else if (idx < step.left || idx > step.right) {
                // Faded for out of search range
                html += `<div class="${className}" style="opacity: 0.3">${num}</div>`;
                return;
            }
            
            html += `<div class="${className}">${num}</div>`;
        });
        
        html += '</div>';
        stepDiv.innerHTML = html;
        container.appendChild(stepDiv);
    });
}


// Linked List Interactive Functions
let linkedListData = [];

function initializeLinkedList() {
    linkedListData = [1, 2, 3];
    displayLinkedList();
}

function displayLinkedList() {
    const container = document.getElementById('linkedListVisualization');
    
    if (linkedListData.length === 0) {
        container.innerHTML = `
            <div class="ll-display">
                <h3>Current Linked List:</h3>
                <div class="visual-array">
                    <div style="padding: 20px; color: #94a3b8;">List is empty</div>
                </div>
            </div>
        `;
        return;
    }
    
    let html = `
        <div class="ll-display">
            <h3>Current Linked List:</h3>
            <div style="display: flex; align-items: center; gap: 10px; margin: 20px 0; flex-wrap: wrap;">
    `;
    
    linkedListData.forEach((value, index) => {
        html += `<div class="array-item">${value}</div>`;
        if (index < linkedListData.length - 1) {
            html += `<span style="font-size: 24px; color: #06b6d4;">→</span>`;
        }
    });
    
    html += `<span style="font-size: 24px; color: #06b6d4;">→</span>
             <div style="padding: 10px; color: #94a3b8;">null</div>
            </div>
            <p style="color: #94a3b8; margin-top: 10px;">Length: ${linkedListData.length} nodes</p>
        </div>
    `;
    
    container.innerHTML = html;
}

function insertAtStart() {
    const value = document.getElementById('linkedListValue').value.trim();
    
    if (!value) {
        alert('Please enter a value!');
        return;
    }
    
    const num = parseInt(value);
    if (isNaN(num)) {
        alert('Please enter a valid number!');
        return;
    }
    
    linkedListData.unshift(num);
    displayLinkedList();
    showMessage(`Inserted ${num} at start`, 'success');
    document.getElementById('linkedListValue').value = '';
}

function insertAtEnd() {
    const value = document.getElementById('linkedListValue').value.trim();
    
    if (!value) {
        alert('Please enter a value!');
        return;
    }
    
    const num = parseInt(value);
    if (isNaN(num)) {
        alert('Please enter a valid number!');
        return;
    }
    
    linkedListData.push(num);
    displayLinkedList();
    showMessage(`Inserted ${num} at end`, 'success');
    document.getElementById('linkedListValue').value = '';
}

function insertAtPosition() {
    const value = document.getElementById('linkedListValue').value.trim();
    const position = document.getElementById('linkedListPosition').value.trim();
    
    if (!value || !position) {
        alert('Please enter both value and position!');
        return;
    }
    
    const num = parseInt(value);
    const pos = parseInt(position);
    
    if (isNaN(num) || isNaN(pos)) {
        alert('Please enter valid numbers!');
        return;
    }
    
    if (pos < 0 || pos > linkedListData.length) {
        alert(`Position must be between 0 and ${linkedListData.length}!`);
        return;
    }
    
    linkedListData.splice(pos, 0, num);
    displayLinkedList();
    showMessage(`Inserted ${num} at position ${pos}`, 'success');
    document.getElementById('linkedListValue').value = '';
    document.getElementById('linkedListPosition').value = '';
}

function deleteNode() {
    const value = document.getElementById('linkedListValue').value.trim();
    
    if (!value) {
        alert('Please enter a value to delete!');
        return;
    }
    
    const num = parseInt(value);
    if (isNaN(num)) {
        alert('Please enter a valid number!');
        return;
    }
    
    const index = linkedListData.indexOf(num);
    
    if (index === -1) {
        alert(`Value ${num} not found in the list!`);
        return;
    }
    
    linkedListData.splice(index, 1);
    displayLinkedList();
    showMessage(`Deleted ${num} from the list`, 'success');
    document.getElementById('linkedListValue').value = '';
}

function clearLinkedList() {
    if (linkedListData.length === 0) {
        alert('List is already empty!');
        return;
    }
    
    linkedListData = [];
    displayLinkedList();
    showMessage('Linked list cleared', 'success');
}

function showMessage(message, type) {
    const container = document.getElementById('linkedListVisualization');
    const messageDiv = document.createElement('div');
    messageDiv.className = `ll-message ${type}`;
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        padding: 12px 20px;
        margin-top: 15px;
        border-radius: 10px;
        font-weight: 600;
        background: ${type === 'success' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'};
        color: ${type === 'success' ? '#10b981' : '#ef4444'};
        border: 1px solid ${type === 'success' ? '#10b981' : '#ef4444'};
        animation: fadeIn 0.3s ease;
    `;
    
    container.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => messageDiv.remove(), 300);
    }, 2000);
}


// Queue Interactive Functions
let queueData = [];

function initializeQueue() {
    queueData = [10, 20, 30];
    displayQueue();
}

function displayQueue() {
    const container = document.getElementById('queueVisualization');
    
    if (queueData.length === 0) {
        container.innerHTML = `
            <div class="ll-display">
                <h3>Current Queue:</h3>
                <div class="visual-array">
                    <div style="padding: 20px; color: #94a3b8;">Queue is empty</div>
                </div>
            </div>
        `;
        return;
    }
    
    let html = `
        <div class="ll-display">
            <h3>Current Queue (FIFO - First In First Out):</h3>
            <div style="display: flex; align-items: center; gap: 10px; margin: 20px 0; flex-wrap: wrap;">
                <div style="padding: 10px; color: #06b6d4; font-weight: 700;">Front →</div>
    `;
    
    queueData.forEach((value, index) => {
        let className = 'array-item';
        if (index === 0) {
            className += ' highlight'; // Highlight front
        }
        html += `<div class="${className}">${value}</div>`;
    });
    
    html += `<div style="padding: 10px; color: #06b6d4; font-weight: 700;">← Rear</div>
            </div>
            <div style="display: flex; gap: 20px; margin-top: 15px; flex-wrap: wrap;">
                <p style="color: #94a3b8;">Size: ${queueData.length}</p>
                <p style="color: #94a3b8;">Front: ${queueData[0]}</p>
                <p style="color: #94a3b8;">Rear: ${queueData[queueData.length - 1]}</p>
            </div>
        </div>
    `;
    
    container.innerHTML = html;
}

function enqueueValue() {
    const value = document.getElementById('queueValue').value.trim();
    
    if (!value) {
        alert('Please enter a value!');
        return;
    }
    
    const num = parseInt(value);
    if (isNaN(num)) {
        alert('Please enter a valid number!');
        return;
    }
    
    queueData.push(num);
    displayQueue();
    showQueueMessage(`Enqueued ${num} at rear`, 'success');
    document.getElementById('queueValue').value = '';
}

function dequeueValue() {
    if (queueData.length === 0) {
        alert('Queue is empty! Cannot dequeue.');
        return;
    }
    
    const removed = queueData.shift();
    displayQueue();
    showQueueMessage(`Dequeued ${removed} from front`, 'success');
}

function peekQueue() {
    if (queueData.length === 0) {
        alert('Queue is empty!');
        return;
    }
    
    showQueueMessage(`Front element is: ${queueData[0]}`, 'info');
}

function getQueueSize() {
    showQueueMessage(`Queue size is: ${queueData.length}`, 'info');
}

function clearQueue() {
    if (queueData.length === 0) {
        alert('Queue is already empty!');
        return;
    }
    
    queueData = [];
    displayQueue();
    showQueueMessage('Queue cleared', 'success');
}

function showQueueMessage(message, type) {
    const container = document.getElementById('queueVisualization');
    const messageDiv = document.createElement('div');
    messageDiv.className = `ll-message ${type}`;
    messageDiv.textContent = message;
    
    let bgColor, textColor, borderColor;
    if (type === 'success') {
        bgColor = 'rgba(16, 185, 129, 0.2)';
        textColor = '#10b981';
        borderColor = '#10b981';
    } else if (type === 'info') {
        bgColor = 'rgba(6, 182, 212, 0.2)';
        textColor = '#06b6d4';
        borderColor = '#06b6d4';
    } else {
        bgColor = 'rgba(239, 68, 68, 0.2)';
        textColor = '#ef4444';
        borderColor = '#ef4444';
    }
    
    messageDiv.style.cssText = `
        padding: 12px 20px;
        margin-top: 15px;
        border-radius: 10px;
        font-weight: 600;
        background: ${bgColor};
        color: ${textColor};
        border: 1px solid ${borderColor};
        animation: fadeIn 0.3s ease;
    `;
    
    container.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => messageDiv.remove(), 300);
    }, 2500);
}


// Binary Tree Interactive Functions
class TreeNode {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

class BinaryTree {
    constructor() {
        this.root = null;
    }
    
    insert(value) {
        const newNode = new TreeNode(value);
        if (!this.root) {
            this.root = newNode;
            return;
        }
        
        const queue = [this.root];
        while (queue.length > 0) {
            const current = queue.shift();
            
            if (!current.left) {
                current.left = newNode;
                return;
            } else {
                queue.push(current.left);
            }
            
            if (!current.right) {
                current.right = newNode;
                return;
            } else {
                queue.push(current.right);
            }
        }
    }
    
    inorder(node = this.root, result = []) {
        if (node) {
            this.inorder(node.left, result);
            result.push(node.value);
            this.inorder(node.right, result);
        }
        return result;
    }
    
    preorder(node = this.root, result = []) {
        if (node) {
            result.push(node.value);
            this.preorder(node.left, result);
            this.preorder(node.right, result);
        }
        return result;
    }
    
    postorder(node = this.root, result = []) {
        if (node) {
            this.postorder(node.left, result);
            this.postorder(node.right, result);
            result.push(node.value);
        }
        return result;
    }
    
    getHeight(node = this.root) {
        if (!node) return 0;
        return 1 + Math.max(this.getHeight(node.left), this.getHeight(node.right));
    }
    
    toArray() {
        if (!this.root) return [];
        const result = [];
        const queue = [this.root];
        
        while (queue.length > 0) {
            const current = queue.shift();
            result.push(current.value);
            
            if (current.left) queue.push(current.left);
            if (current.right) queue.push(current.right);
        }
        
        return result;
    }
}

let binaryTree = new BinaryTree();

function initializeTree() {
    binaryTree = new BinaryTree();
    binaryTree.insert(1);
    binaryTree.insert(2);
    binaryTree.insert(3);
    binaryTree.insert(4);
    binaryTree.insert(5);
    displayTree();
}

function displayTree() {
    const container = document.getElementById('treeVisualization');
    
    if (!binaryTree.root) {
        container.innerHTML = `
            <div class="ll-display">
                <h3>Current Binary Tree:</h3>
                <div class="visual-array">
                    <div style="padding: 20px; color: #94a3b8;">Tree is empty</div>
                </div>
            </div>
        `;
        return;
    }
    
    const treeArray = binaryTree.toArray();
    const height = binaryTree.getHeight();
    
    let html = `
        <div class="ll-display">
            <h3>Current Binary Tree:</h3>
            <div class="tree-visual">
                ${generateTreeHTML(binaryTree.root, 0)}
            </div>
            <div style="display: flex; gap: 20px; margin-top: 20px; flex-wrap: wrap;">
                <p style="color: #94a3b8;">Nodes: ${treeArray.length}</p>
                <p style="color: #94a3b8;">Height: ${height}</p>
                <p style="color: #94a3b8;">Root: ${binaryTree.root.value}</p>
            </div>
            <div style="margin-top: 15px;">
                <p style="color: #94a3b8; font-weight: 600;">Level Order: ${treeArray.join(', ')}</p>
            </div>
        </div>
    `;
    
    container.innerHTML = html;
}

function generateTreeHTML(node, level) {
    if (!node) return '';
    
    const indent = level * 40;
    let html = `
        <div style="margin-left: ${indent}px; margin-top: 10px;">
            <div class="array-item" style="display: inline-flex;">${node.value}</div>
    `;
    
    if (node.left || node.right) {
        html += '<div style="margin-left: 20px;">';
        if (node.left) {
            html += `<div style="color: #06b6d4; font-size: 12px;">L: ${generateTreeHTML(node.left, level + 1)}</div>`;
        }
        if (node.right) {
            html += `<div style="color: #3b82f6; font-size: 12px;">R: ${generateTreeHTML(node.right, level + 1)}</div>`;
        }
        html += '</div>';
    }
    
    html += '</div>';
    return html;
}

function insertTreeNode() {
    const value = document.getElementById('treeValue').value.trim();
    
    if (!value) {
        alert('Please enter a value!');
        return;
    }
    
    const num = parseInt(value);
    if (isNaN(num)) {
        alert('Please enter a valid number!');
        return;
    }
    
    binaryTree.insert(num);
    displayTree();
    showTreeMessage(`Inserted ${num} into tree`, 'success');
    document.getElementById('treeValue').value = '';
}

function showInorder() {
    if (!binaryTree.root) {
        alert('Tree is empty!');
        return;
    }
    
    const result = binaryTree.inorder();
    showTreeMessage(`Inorder (L-Root-R): ${result.join(', ')}`, 'info');
}

function showPreorder() {
    if (!binaryTree.root) {
        alert('Tree is empty!');
        return;
    }
    
    const result = binaryTree.preorder();
    showTreeMessage(`Preorder (Root-L-R): ${result.join(', ')}`, 'info');
}

function showPostorder() {
    if (!binaryTree.root) {
        alert('Tree is empty!');
        return;
    }
    
    const result = binaryTree.postorder();
    showTreeMessage(`Postorder (L-R-Root): ${result.join(', ')}`, 'info');
}

function clearTree() {
    if (!binaryTree.root) {
        alert('Tree is already empty!');
        return;
    }
    
    binaryTree = new BinaryTree();
    displayTree();
    showTreeMessage('Tree cleared', 'success');
}

function showTreeMessage(message, type) {
    const container = document.getElementById('treeVisualization');
    const messageDiv = document.createElement('div');
    messageDiv.className = `ll-message ${type}`;
    messageDiv.textContent = message;
    
    let bgColor, textColor, borderColor;
    if (type === 'success') {
        bgColor = 'rgba(16, 185, 129, 0.2)';
        textColor = '#10b981';
        borderColor = '#10b981';
    } else if (type === 'info') {
        bgColor = 'rgba(6, 182, 212, 0.2)';
        textColor = '#06b6d4';
        borderColor = '#06b6d4';
    } else {
        bgColor = 'rgba(239, 68, 68, 0.2)';
        textColor = '#ef4444';
        borderColor = '#ef4444';
    }
    
    messageDiv.style.cssText = `
        padding: 12px 20px;
        margin-top: 15px;
        border-radius: 10px;
        font-weight: 600;
        background: ${bgColor};
        color: ${textColor};
        border: 1px solid ${borderColor};
        animation: fadeIn 0.3s ease;
    `;
    
    container.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => messageDiv.remove(), 300);
    }, 3000);
}
