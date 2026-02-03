const { execSync } = require('child_process');

try {
  console.log('Building with CI=false...');
  execSync('CI=false react-scripts build', { stdio: 'inherit' });
  console.log('Build successful!');
} catch (error) {
  console.error('Build failed:', error.message);
  process.exit(1);
}