/**
 * Cross-platform postinstall script for ERP-MPP
 * Installs server dependencies cleanly without recursive postinstall loops or Windows symlink EPERM errors.
 */
import { execSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

// Guard against recursive execution
if (process.env.POSTINSTALL_RUNNING === 'true') {
  process.exit(0);
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const serverDir = path.resolve(rootDir, 'server');

try {
  console.log('📦 [postinstall] Installing server dependencies from:', serverDir);

  // Clean environment variables to prevent parent workspace pollution & recursive lifecycle loops
  const env = { ...process.env, POSTINSTALL_RUNNING: 'true' };
  delete env.npm_config_prefix;
  delete env.npm_lifecycle_event;

  // Execute npm install with cwd explicitly set to server directory.
  // Running from server directory prevents npm Arborist from attempting to symlink
  // the parent workspace (which triggers Windows EPERM errno -4048).
  execSync('npm install', {
    cwd: serverDir,
    stdio: 'inherit',
    env,
  });

  console.log('✅ [postinstall] Server dependencies and Prisma client installed successfully.');
} catch (error) {
  console.error('❌ [postinstall] Error installing server dependencies:', error.message);
  process.exit(1);
}
