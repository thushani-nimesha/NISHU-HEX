const fs = require('fs');
const lines = fs.readFileSync('C:\\Users\\Thushani Nimesha\\.gemini\\antigravity\\brain\\d97d9528-bd90-45d2-a9fc-d6497a2790dc\\.system_generated\\logs\\transcript.jsonl', 'utf-8').split('\n').filter(Boolean);
for (let i = lines.length - 1; i >= 0; i--) {
    try {
        const obj = JSON.parse(lines[i]);
        if (obj.type === 'RUN_COMMAND' && obj.content && obj.content.includes('[diff_block_start]') && obj.content.includes('saveAdminLinks')) {
            fs.writeFileSync('C:\\Users\\Thushani Nimesha\\Desktop\\NISHU PANEL WEB 2\\diff_output.txt', obj.content);
            console.log('Found it!');
            break;
        }
    } catch(e){}
}
