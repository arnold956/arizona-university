// Wait until the DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
    // Dynamically inject CSS styles
    const style = document.createElement('style');
    style.textContent = `
        body {
            margin: 0;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #f4f4f4;
            color: #333;
        }

        header {
            background-color: #333;
            color: white;
            padding: 20px 0;
            text-align: center;
        }

        nav {
            background-color: #444;
            padding: 10px;
            text-align: center;
        }

        nav a {
            color: white;
            margin: 0 15px;
            text-decoration: none;
            transition: color 0.3s;
        }

        nav a:hover {
            color: #00bcd4;
        }

        .container {
            max-width: 1000px;
            margin: 20px auto;
            padding: 20px;
            background-color: white;
        }

        footer {
            background-color: #333;
            color: white;
            text-align: center;
            padding: 15px 0;
        }

        .dark-mode {
            background-color: #111;
            color: #eee;
        }

        .dark-mode header,
        .dark-mode nav,
        .dark-mode footer {
            background-color: #222;
        }

        .dark-mode nav a {
            color: #ccc;
        }

        .toggle-btn {
            margin-top: 20px;
            padding: 10px 20px;
            background-color: #333;
            color: white;
            border: none;
            cursor: pointer;
        }

        .toggle-btn:hover {
            background-color: #555;
        }
    `;
    document.head.appendChild(style);

    // Add Dark Mode Toggle Button
    const button = document.createElement('button');
    button.textContent = 'Toggle Dark Mode';
    button.className = 'toggle-btn';

    const container = document.querySelector('.container');
    if (container) {
        container.appendChild(button);
    }

    button.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');

        button.textContent = document.body.classList.contains('dark-mode')
            ? 'Switch to Light Mode'
            : 'Toggle Dark Mode';
    });

    console.log("Dynamic styles and dark mode button added.");
});
