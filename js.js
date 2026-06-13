document.addEventListener('DOMContentLoaded', () => {
    const notepad = document.getElementById('notepad');
    const saveBtn = document.getElementById('saveBtn');
    const notesList = document.getElementById('notesList');

    // 1. Завантаження збережених нотаток при старті
    let notes = JSON.parse(localStorage.getItem('savedNotes')) || [];
    renderNotes();

    // 2. Функція відображення списку нотаток
    function renderNotes() {
        notesList.innerHTML = '';
        notes.forEach((note, index) => {
            const li = document.createElement('li');
            li.textContent = note.length > 30 ? note.substring(0, 30) + '...' : note;
            
            // Кнопка видалення для кожної нотатки
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = '❌';
            deleteBtn.style.marginLeft = '10px';
            deleteBtn.onclick = () => deleteNote(index);

            li.appendChild(deleteBtn);
            notesList.appendChild(li);
        });
    }

    // 3. Ручне збереження по кліку на кнопку
    saveBtn.addEventListener('click', () => {
        const text = notepad.value.trim();
        if (text) {
            notes.push(text);
            localStorage.setItem('savedNotes', JSON.stringify(notes));
            renderNotes();
            notepad.value = ''; // Очищення текстового поля
        }
    });

    // 4. Функція видалення нотатки
    window.deleteNote = (index) => {
        notes.splice(index, 1);
        localStorage.setItem('savedNotes', JSON.stringify(notes));
        renderNotes();
    };

    // 5. Автозбереження поточного тексту (чернетки) під час введення
    notepad.value = localStorage.getItem('notepadDraft') || '';
    notepad.addEventListener('input', () => {
        localStorage.setItem('notepadDraft', notepad.value);
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const notepad = document.getElementById('notepad');
    const saveBtn = document.getElementById('saveBtn');
    const notesList = document.getElementById('notesList');

    let notes = JSON.parse(localStorage.getItem('savedNotes')) || [];
    notepad.value = localStorage.getItem('notepadDraft') || '';

    function renderNotes() {
        notesList.innerHTML = '';
        
        notes.forEach((noteObj, index) => {
            // Перевірка на випадок старих даних у браузері
            if (typeof noteObj === 'string') {
                noteObj = { text: noteObj, completed: false };
                notes[index] = noteObj;
            }

            const li = document.createElement('li');
            li.className = 'note-item';

            const textContainer = document.createElement('div');
            textContainer.className = 'note-text-container';
            textContainer.textContent = noteObj.text;

            // Якщо статус виконано — додаємо клас закреслення
            if (noteObj.completed) {
                textContainer.classList.add('crossed');
            }

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = '❌';
            deleteBtn.className = 'delete-btn';
            
            deleteBtn.addEventListener('click', () => {
                if (!noteObj.completed) {
                    noteObj.completed = true;
                } else {
                    notes.splice(index, 1);
                }
                localStorage.setItem('savedNotes', JSON.stringify(notes));
                renderNotes();
            });
            
            li.appendChild(textContainer);
            li.appendChild(deleteBtn);
            notesList.appendChild(li);
        });
    }

    saveBtn.addEventListener('click', () => {
        const text = notepad.value.trim();
        if (text !== '') {
            notes.push({ text: text, completed: false });
            localStorage.setItem('savedNotes', JSON.stringify(notes));
            notepad.value = '';
            localStorage.removeItem('notepadDraft');
            renderNotes();
        }
    });

    notepad.addEventListener('input', () => {
        localStorage.setItem('notepadDraft', notepad.value);
    });

    renderNotes();
});


