const fs = require('fs');
const path = require('path');

// Read the port from backend .port file
try {
  const portFile = path.join(__dirname, 'backend', '.port');
  if (fs.existsSync(portFile)) {
    const port = fs.readFileSync(portFile, 'utf8').trim();

    // Update App.tsx
    const appPath = path.join(__dirname, 'src', 'App.tsx');
    let appContent = fs.readFileSync(appPath, 'utf8');

    // Replace the baseURL line
    appContent = appContent.replace(
      /axios\.defaults\.baseURL = 'http:\/\/localhost:\d+';/,
      `axios.defaults.baseURL = 'http://localhost:${port}';`
    );

    fs.writeFileSync(appPath, appContent);
    console.log(`✅ Updated frontend to use port ${port}`);
  }
} catch (error) {
  console.log('⚠️ Could not update frontend port automatically');
  console.log('Please manually update src/App.tsx with the backend port');
}