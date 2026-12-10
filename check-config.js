const apiKey = process.env.API_KEY;
const appName = process.env.APP_NAME || 'unnamed app';

if (!apiKey) {
  console.error('❌ API_KEY is missing!');
  process.exit(1);
}

console.log(`App name: ${appName}`);
console.log(`API key loaded (${apiKey.length} characters)`);
console.log(`Let's try printing the key: ${apiKey}`); // see what GitHub does with this