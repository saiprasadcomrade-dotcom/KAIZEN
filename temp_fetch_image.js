/*
  Helper script (not used in the React app build).
  Kept in repo for development.
*/

/* eslint-disable no-undef */

const https = require('https');
const url = 'https://kommodo.ai/i/x2Y54M1Q6GTKILf5C2oY';

https
  .get(url, (res) => {
    let data = '';
    res.on('data', (chunk) => (data += chunk));
    res.on('end', () => {
      const match = data.match(/<meta property="og:image" content="([^"]+)"/);
      console.log(match ? match[1] : 'NO OG IMAGE');
    });
  })
  .on('error', (e) => {
    console.error('ERR', e.message);
  });
