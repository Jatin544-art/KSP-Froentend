const fs = require('fs');
const https = require('https');

const screens = [
  { name: 'login', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1NjQyN2Q5Y2E2ZTcwN2M0ZDE3YmMwMWU0YTMyEgsSBxDa3_yziA4YAZIBJAoKcHJvamVjdF9pZBIWQhQxNTM3OTYxNzgxNjIyNzk0ODAzNA&filename=&opi=89354086' },
  { name: 'case_file', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1NjQyYzQxZDI5YjAwODE2ZDk5MGQzMmMwZjkxEgsSBxDa3_yziA4YAZIBJAoKcHJvamVjdF9pZBIWQhQxNTM3OTYxNzgxNjIyNzk0ODAzNA&filename=&opi=89354086' },
  { name: 'reports', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1NjQyYzNkYmY5OWUwOTM0ZjdhNGM1M2I5ZThkEgsSBxDa3_yziA4YAZIBJAoKcHJvamVjdF9pZBIWQhQxNTM3OTYxNzgxNjIyNzk0ODAzNA&filename=&opi=89354086' },
  { name: 'settings', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1NjQyYzQ2Nzg4ZTMwMWE2MjljZGRhM2Q2MWEyEgsSBxDa3_yziA4YAZIBJAoKcHJvamVjdF9pZBIWQhQxNTM3OTYxNzgxNjIyNzk0ODAzNA&filename=&opi=89354086' },
  { name: 'crime_analytics', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1NjQyZGVmZmE5OTYwNjM5NzBhNjNjMGU2ZDY3EgsSBxDa3_yziA4YAZIBJAoKcHJvamVjdF9pZBIWQhQxNTM3OTYxNzgxNjIyNzk0ODAzNA&filename=&opi=89354086' },
  { name: 'ai_assistant', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1NjQyODAyMGE0OGEwOTI1YzJiMmQ4Mjg1Y2UzEgsSBxDa3_yziA4YAZIBJAoKcHJvamVjdF9pZBIWQhQxNTM3OTYxNzgxNjIyNzk0ODAzNA&filename=&opi=89354086' },
  { name: 'search_analytics', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1NjQyN2ZlMzVmZjkwNWMyYzkyMTViMGNiNDM4EgsSBxDa3_yziA4YAZIBJAoKcHJvamVjdF9pZBIWQhQxNTM3OTYxNzgxNjIyNzk0ODAzNA&filename=&opi=89354086' },
  { name: 'crime_map', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1NjQyYzNjNzEyY2YwMDMwMTE5NzdmMTE5MWNkEgsSBxDa3_yziA4YAZIBJAoKcHJvamVjdF9pZBIWQhQxNTM3OTYxNzgxNjIyNzk0ODAzNA&filename=&opi=89354086' },
  { name: 'dashboard', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1NjQyODBlM2VlYTUwODE2ZmUwYWFiMTNjY2E4EgsSBxDa3_yziA4YAZIBJAoKcHJvamVjdF9pZBIWQhQxNTM3OTYxNzgxNjIyNzk0ODAzNA&filename=&opi=89354086' }
];

screens.forEach(screen => {
  https.get(screen.url, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      fs.writeFileSync(`${screen.name}.html`, data);
      console.log(`Saved ${screen.name}.html`);
    });
  }).on('error', err => console.log(err));
});
