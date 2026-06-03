const https = require('https');

const shortUrl = 'https://forms.gle/nSBjnHCMUR5NGSmo8';

https.get(shortUrl, (res) => {
  if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
    const fullUrl = res.headers.location;
    console.log("Full URL:", fullUrl);
    
    // Now fetch the full URL
    https.get(fullUrl, (res2) => {
      let data = '';
      res2.on('data', chunk => data += chunk);
      res2.on('end', () => {
        const match = data.match(/FB_PUBLIC_LOAD_DATA_ = (.*?);/);
        if (match) {
          const formData = JSON.parse(match[1]);
          const questions = formData[1][1];
          questions.forEach(q => {
            console.log(`Title: ${q[1]}`);
            console.log(`Entry ID: entry.${q[4][0][0]}`);
          });
        } else {
          console.log("Could not parse form data.");
        }
      });
    });
  } else {
    console.log("Not a redirect.", res.statusCode);
  }
}).on('error', (e) => {
  console.error(e);
});
