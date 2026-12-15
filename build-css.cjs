const fs = require('fs');
const path = require('path');
const postcss = require('postcss');
const tailwindcss = require('@tailwindcss/postcss');

const projectDir = process.cwd();

// Read the tailwind.css file which contains custom styles
const tailwindCssPath = path.join(projectDir, 'src', 'tailwind.css');
const tailwindInput = fs.readFileSync(tailwindCssPath, 'utf-8');

const inputPath = path.join(projectDir, 'tailwind-input.css');
const outputPath = path.join(projectDir, 'src', 'index.css');

fs.writeFileSync(inputPath, tailwindInput);

async function build() {
  try {
    const input = fs.readFileSync(inputPath, 'utf-8');
    
    const result = await postcss([tailwindcss()]).process(input, {
      from: inputPath,
      to: outputPath
    });
    
    fs.writeFileSync(outputPath, result.css);
    
    console.log('CSS generated successfully');
    console.log('Output size:', result.css.length, 'bytes');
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
}

build();
