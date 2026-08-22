const fs = require('fs');
let html = fs.readFileSync('C:\\Users\\Thushani Nimesha\\Desktop\\NISHU PANEL WEB 2\\index.html', 'utf-8');

// Find the first </footer>
const footerIndex = html.indexOf('</footer>');
if (footerIndex !== -1) {
    html = html.substring(0, footerIndex + 9) + '\n    </div> <!-- END main-app-content -->\n';
}

const cleanScript = fs.readFileSync('C:\\Users\\Thushani Nimesha\\Desktop\\NISHU PANEL WEB 2\\clean_script.html', 'utf-8');

fs.writeFileSync('C:\\Users\\Thushani Nimesha\\Desktop\\NISHU PANEL WEB 2\\index.html', html + cleanScript);
console.log('Fixed index.html successfully!');
