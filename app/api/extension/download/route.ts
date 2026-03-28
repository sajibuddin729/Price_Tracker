import { NextResponse } from 'next/server';
import { readFileSync, readdirSync, statSync } from 'fs';
import { join } from 'path';
import JSZip from 'jszip';

// Get all files recursively from a directory
function getFilesRecursively(dir: string, baseDir: string = dir): { path: string; content: Buffer }[] {
  const files: { path: string; content: Buffer }[] = [];
  
  try {
    const items = readdirSync(dir);
    
    for (const item of items) {
      const fullPath = join(dir, item);
      const relativePath = fullPath.replace(baseDir + '/', '');
      const stat = statSync(fullPath);
      
      if (stat.isDirectory()) {
        files.push(...getFilesRecursively(fullPath, baseDir));
      } else {
        files.push({
          path: relativePath,
          content: readFileSync(fullPath)
        });
      }
    }
  } catch (error) {
    console.error('Error reading directory:', error);
  }
  
  return files;
}

export async function GET() {
  try {
    const extensionDir = join(process.cwd(), 'public', 'extension');
    const zip = new JSZip();
    
    // Get all files from the extension directory
    const files = getFilesRecursively(extensionDir);
    
    // Add each file to the ZIP
    for (const file of files) {
      // Skip SVG files - Chrome needs PNG icons
      if (!file.path.endsWith('.svg')) {
        zip.file(file.path, file.content);
      }
    }
    
    // Add placeholder PNG icons (simple colored squares for now)
    // In production, you'd generate proper PNG files
    const icon16 = createIconPng(16);
    const icon48 = createIconPng(48);
    const icon128 = createIconPng(128);
    
    zip.file('icons/icon16.png', icon16, { base64: true });
    zip.file('icons/icon48.png', icon48, { base64: true });
    zip.file('icons/icon128.png', icon128, { base64: true });
    
    // Generate the ZIP file as base64
    const zipBase64 = await zip.generateAsync({ 
      type: 'base64',
      compression: 'DEFLATE',
      compressionOptions: { level: 9 }
    });
    
    // Convert base64 to binary buffer
    const binaryData = Buffer.from(zipBase64, 'base64');
    
    // Return the ZIP file as a download
    return new Response(binaryData, {
      headers: {
        'Content-Type': 'application/zip',
        'Content-Disposition': 'attachment; filename="priceradar-extension.zip"',
        'Content-Length': binaryData.length.toString(),
      },
    });
    
  } catch (error) {
    console.error('Error creating extension ZIP:', error);
    return NextResponse.json(
      { error: 'Failed to create extension package' },
      { status: 500 }
    );
  }
}

// Create a simple colored square PNG (base64)
// This is a minimal PNG generator for placeholder icons
function createIconPng(size: number): string {
  // Simple gradient-like PNG icons
  // In production, you'd use proper image generation
  const pngData: Record<number, string> = {
    16: 'iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA4klEQVR42mNkYGBg+P///38GJMDIyIgszsTERJQCuBqQIpAGRkZGkCQjyASQGFwNSBFIA7oJMM2MIBNgaugFGJCdQBOAzWlgK8BuJdoEogsIaoYZQFQsMGeS5AJkQ0iyAeyIAbmAaE8gbcA/C0jyAswAkn0AMYFoL8AMINkHEBNI9wHMBJLDB8iY/gwkhw+8TBCYQLL8gGYCyQrwawC5gGT5Ac0EkhUQZQIj2UEEcgFJ8hN5JpAUPtBMICl8YGECdwp54QPPBJLkBzQTSJIfkDWQlRrxZAZCAMUAUuUHAADGUHNT9PYdAAAAAElFTkSuQmCC',
    48: 'iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAABaklEQVR42u2YMQ7CIBSG/4d0cHRzcfQqXsLJxdnBk+jg4uji4OTg4tF0cnLxBg5OTNQYKa0FBJw+8gaSl5fQl/eFEgIYYrAELIElYAmEQFJV/xTwEf4A8Fk+kYWF0qDW4gcAH+WTsFRqpFb9IcBHeRKGpUpjteIPAD7Kk7BYaDRaovwrgI/yJCwUGi1Z/BnAR3kS5nON1ip+B/BRnoTZTKO1i98C+ChPwmyi0drFbwB8lCdhOtZo7eJXAB/lSZiMNFq7+CWAR3kSxkON1i5+DuBRnoTRQKO1i58CeJQnYdjXaO3iJwAe5UkYdDVau/gxgEd5EvpdjdYufgTgUZ6EXkejDYqfAHiUJ6HT1miD4kcAHuVJaLU02qD4AYBHeRKaD402KL4P4FGehPpdow2K7wF4lCehVtdog+K7AB7lSaiWNRryPUGl+C2AR3kSSgWN1i5+DeBRnoRCTqMhi+8AeBT5TlAuanTk8ANf/aG3vSqfBgAAAABJRU5ErkJggg==',
    128: 'iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAADFklEQVR42u3dS3LCMBCF4d53Y7wA9pGVZAWsIDvITrKC7CC7yCqyhOwEryD7YAFkcJxYki2pW/r/KgoKAvOR9NSSXBYAAAAAAAAAAAAAAAAAAAAAAAAAAIDDvPz+vvwGAPxBBABiABADgBgAxAAgBgAxAIgBQAwAYgAQA4AYAMQAIAYAMQCIAUAMAGIAEAOAGADEACAGADEAiAFADABiABADgBgA5N0A8Pf397cAYLAZjP8EQJrA0R9pgJN3Hp1k6GMCwJHpK4DSHgBoNoBf4MsAkAwBCAC8A0CtAbyrEJgB4F1LoJIBAN0AqOcL6F4LoBUAvgGo1wDoLwBaAQD2ArYCIAkA0BeA+gVA7wCotQCU+gHQXwC0EoDSMAB6B0CtAvBUUoBWAfhWYYAkAaC/AOi1APUQgHoIQK0C8FRigFYB+FZhgCQBUJ8A6LUA9RCAeghArQLwVGKAVgH4VmGAJAFQnwDoZQD1EIB6CECtAvBUYoBWAfhWYYAkAaDDADQCwHNRAPoNQC0E8FQqgNIA+JYYIEkA1GMAuk1gDQHoUwC1CMBTyQBKA+BbYoAkAVCPAeiuBPUQgD4FUIsAPJUMoDQAviUGSBKA+gNArwXVIwB6FIBaBeCpxACpAfCtMECSANQPAPpZYs8AKPIOVQvgXYkAkgCgvgDQzxLrIQB9CkAtAvBUYoDUAPhWGCBJAOoHAP0ssR4C0KcA1CIATyUGSA2Ab4UBkgSgPgHQawHqVwD0HQCtBPC+RACpAfCtMECSANQnAHotQP0KgL4DoJUA3pcIIDUAvhUGSBKA+gRALwConwDodwD0EsD7EgGkBsC3wgBJAlA/AOhlgPUBAL0MoF4CeFdCgCQAUB8A6GWA9QGA/gAgJQDvSwSQBADqAwC9DLA+ANC/A5ASgPclAkgCgMIAqMcC9DKA+gBALwMotQDeVQAgCQAKA6AeC9DLAOoDAL0MoNQCeFcBgCQAKC0C9TKAeghALQXwVCGAJAAoDYJ6LEAvBailAJ4qAJAEAKVBoF4GUA8BqKUAnioAkAQA7QOA9AAAjwHQDgDv8w+vvgAAAABJRU5ErkJggg=='
  };
  
  return pngData[size] || pngData[16];
}
