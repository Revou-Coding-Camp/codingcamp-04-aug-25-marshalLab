document.addEventListener('DOMContentLoaded', () => {
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const dateInput = document.getElementById('date-input');
    const currentTasksList = document.getElementById('current-tasks');
    const historyTasksList = document.getElementById('history-tasks');

    // Mengambil data dari localStorage saat halaman dimuat
    let currentTasks = JSON.parse(localStorage.getItem('currentTasks')) || [];
    let historyTasks = JSON.parse(localStorage.getItem('historyTasks')) || [];

    // Fungsi untuk merender (menampilkan) semua tugas
    function renderTasks() {
        currentTasksList.innerHTML = '';
        historyTasksList.innerHTML = '';

        // Tampilkan tugas yang belum selesai
        currentTasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.innerHTML = `
                <div class="task-details">
                    <span>${task.name}</span>
                    <span>Deadline: ${task.date}</span>
                </div>
                <div class="actions">
                    <button class="complete-btn" data-index="${index}">&#10003;</button>
                    <button class="delete-btn" data-index="${index}">&#10007;</button>
                </div>
            `;
            currentTasksList.appendChild(li);
        });

        // Tampilkan riwayat tugas yang sudah selesai
        historyTasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.classList.add('done');
            li.innerHTML = `
                <div class="task-details">
                    <span>${task.name}</span>
                    <span>Selesai: ${task.dateCompleted}</span>
                </div>
                <div class="actions">
                    <button class="restore-btn" data-index="${index}">&#8635;</button>
                </div>
            `;
            historyTasksList.appendChild(li);
        });

        saveTasks();
    }

    // Fungsi untuk menyimpan data ke LocalStorage
    function saveTasks() {
        localStorage.setItem('currentTasks', JSON.stringify(currentTasks));
        localStorage.setItem('historyTasks', JSON.stringify(historyTasks));
    }

    // Event listener saat form disubmit
    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const taskName = taskInput.value.trim();
        const taskDate = dateInput.value;
        
        // Validasi input
        if (taskName && taskDate) {
            const newTask = {
                name: taskName,
                date: taskDate
            };
            currentTasks.push(newTask);
            taskInput.value = '';
            dateInput.value = '';
            renderTasks();
        } else {
            alert('Mohon isi nama tugas dan tanggal deadline.');
        }
    });

    // Event listener untuk tombol di daftar tugas (selesai & hapus)
    currentTasksList.addEventListener('click', (e) => {
        const index = e.target.dataset.index;
        if (e.target.classList.contains('complete-btn')) {
            const completedTask = currentTasks.splice(index, 1)[0];
            completedTask.dateCompleted = new Date().toLocaleDateString();
            historyTasks.push(completedTask);
            renderTasks();
        } else if (e.target.classList.contains('delete-btn')) {
            currentTasks.splice(index, 1);
            renderTasks();
        }
    });

    // Event listener untuk tombol di riwayat tugas (kembalikan)
    historyTasksList.addEventListener('click', (e) => {
        if (e.target.classList.contains('restore-btn')) {
            const index = e.target.dataset.index;
            const restoredTask = historyTasks.splice(index, 1)[0];
            delete restoredTask.dateCompleted; // Hapus properti selesai
            currentTasks.push(restoredTask);
            renderTasks();
        }
    });

    // Render tugas saat halaman pertama kali dimuat
    renderTasks();
});