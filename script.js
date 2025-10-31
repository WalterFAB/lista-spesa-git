function addItem() {
    const input = document.getElementById('itemInput');
    const item = input.value.trim();
    
    if (item === '') {
        alert('Inserisci un articolo!');
        return;
    }
    
    const ul = document.getElementById('shoppingList');
    const li = document.createElement('li');
    li.innerHTML = `
        <span>${item}</span>
        <button class="delete-btn" onclick="deleteItem(this)">Elimina</button>
    `;
    
    ul.appendChild(li);
    input.value = '';
}

function deleteItem(button) {
    button.parentElement.remove();
}

// Permetti di aggiungere con Enter
document.getElementById('itemInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addItem();
    }
});
