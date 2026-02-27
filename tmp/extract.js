const fs = require('fs');
const pdf = require('pdf-parse');

const dataBuffer = fs.readFileSync('../CV (AutoRecovered).pdf');

pdf(dataBuffer).then(function (data) {
    fs.writeFileSync('../cv_text.txt', data.text);
    console.log('Extraction complete. Output saved to cv_text.txt');
}).catch(err => {
    console.error('Error extracting PDF:', err);
});
