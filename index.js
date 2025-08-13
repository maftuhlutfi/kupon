var lastNumber = 1000

const generateColumn = () => {
    const colDiv = document.createElement('div');
    colDiv.classList.add('col');
    const number1Div = document.createElement('div');
    number1Div.classList.add('number-1');
    const number2Div = document.createElement('div');
    number2Div.classList.add('number-2');

    // Menghasilkan nomor acak dari 1 - 4
    const randomNumber = lastNumber + (Math.floor(Math.random() * 35) + 1);

    // Mengatur konten HTML dengan nomor acak
    number1Div.textContent = randomNumber;
    number2Div.textContent = randomNumber;

    // Menambahkan elemen HTML ke dalam kolom div
    colDiv.appendChild(number1Div);
    colDiv.appendChild(number2Div);

    // Menggabungkan kolom div dengan elemen HTML yang ada di halaman
    const parentDiv = document.querySelector('#kupon-grid');
    parentDiv.appendChild(colDiv);
    lastNumber = randomNumber
}

for (let i = 0; i < 500; i++) {
    generateColumn()
}