const fs = require('fs');

fetch('https://docs.google.com/forms/d/e/1FAIpQLSf1YKTnxXHo7_x_YYW_i8auwxLix4v4nOUgWAqGpzMyPVAjXg/viewform')
  .then(res => res.text())
  .then(html => {
    // Look for the FB_PUBLIC_LOAD_DATA_ array which contains form structure
    const match = html.match(/FB_PUBLIC_LOAD_DATA_ = (.*?);/);
    if (match) {
      const data = JSON.parse(match[1]);
      const questions = data[1][1];
      questions.forEach(q => {
        console.log(`Title: ${q[1]}`);
        console.log(`Entry ID: entry.${q[4][0][0]}`);
      });
    } else {
      console.log('Could not find form data');
    }
  });
