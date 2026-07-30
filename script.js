function openTab(tabName) {
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });

    document.getElementById(tabName).classList.add('active');
}

function toggleDarkMode() {
    document.body.classList.toggle('dark');
}