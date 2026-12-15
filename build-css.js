import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectDir = process.cwd();

// Create tailwind input CSS
const tailwindInput = `
@tailwind base;
@tailwind components;
@tailwind utilities;

@source "./src/**/*.{ts,tsx}";
@source "./index.html";
`;

const inputPath = path.join(projectDir, 'tailwind-input.css');
const outputPath = path.join(projectDir, 'src', 'index.css');

fs.writeFileSync(inputPath, tailwindInput);

try {
  // Use postcss CLI to process the CSS
  const result = execSync(
    `npx postcss ${inputPath} -o ${outputPath} --repl --use @tailwindcss/postcss`,
    {
      cwd: projectDir,
      stdio: 'pipe',
      encoding: 'utf-8',
      shell: true
    }
  );
  
  console.log('CSS generated successfully');
  console.log(result);
} catch (error) {
  console.error('Error generating CSS:', error.message);
  // Create a basic CSS file as fallback with proper Tailwind content
  const fallbackCss = `
/* Generated Tailwind CSS */
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer utilities {
  .typewriter-cursor {
    @apply inline-block w-0.5 h-6 bg-white animate-pulse;
  }
}
`;
  fs.writeFileSync(outputPath, fallbackCss);
  console.log('Created fallback CSS');
} finally {
  // Clean up temp file
  if (fs.existsSync(inputPath)) {
    fs.unlinkSync(inputPath);
  }
}
