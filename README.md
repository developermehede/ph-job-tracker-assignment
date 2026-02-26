### 1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

Answer: 
getElementById()
শুধু ID দিয়ে একটা element ধরে সবসময় single element return করে

getElementsByClassName()
class দিয়ে ধরে HTMLCollection দেয়, একাধিক element হতে পারে

querySelector()
CSS selector দিয়ে ধরে এবং প্রথম matching element return করে

querySelectorAll()
CSS selector দিয়ে ধরে সব matching element return করে NodeList হিসেবে

### 2. How do you create and insert a new element into the DOM?

<!-- Need to Create a Element first with createElement -->
let title = document.createElement('h1');

<!-- Then add text inside the element -->
title.innerText = "Hello";

<!-- Then append it in the parent element. -->
parent.appendChild(title);



### 3. What is Event Bubbling? And how does it work?

event নিচের element থেকে শুরু হয়ে উপরের দিকে উঠতে থাকে।
button এ click করলে
button => parent div => body => document

নিচ থেকে উপরে উঠাকেই bubbling বলা হয়। 

### 4. What is Event Delegation in JavaScript? Why is it useful?
Event Delegation মানে —
child এ event না দিয়ে parent এ event দেওয়া।

যেমনঃ
parent.addEventListener('click', function(e){
    if(e.target.tagName === 'BUTTON'){
        console.log('Clicked');
    }

### 5. What is the difference between preventDefault() and stopPropagation() methods?

preventDefault()
browser এর default কাজ বন্ধ করে
যেমন: form submit, link redirect

stopPropagation()
event bubble হওয়া বন্ধ করে
মানে parent এ উঠতে দেয় না

