// hello.js - Enhanced external script

function hello() {
    // Create a new paragraph element
    const para = document.createElement('p');
    para.textContent = 'Hello from the external script! This is a bit more interactive.';
    para.style.color = 'blue';
    para.style.fontSize = '18px';
    para.style.margin = '10px 0';
    
    // Append it to the body
    document.body.appendChild(para);
    
    // Also log to console for debugging
    console.log('External script loaded and executed successfully!');
    
    // Optional: Add a simple event listener to the new paragraph
    para.addEventListener('click', function() {
        this.style.color = this.style.color === 'blue' ? 'red' : 'blue';
    });
}