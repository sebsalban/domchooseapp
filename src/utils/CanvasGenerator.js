// src/utils/CanvasGenerator.js
export async function generateAndShareCanvas(option) {
    const size = 500;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('No se pudo crear la imagen.');
  
    // Fondo
    ctx.fillStyle = '#FFCE32';
    ctx.fillRect(0, 0, size, size);
  
    // Título
    ctx.fillStyle = '#1D63FF';
    ctx.font = '28px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('TU ELECCIÓN', size / 2, 30);
  
    // Círculo
    const circleX = size / 2;
    const circleY = size / 2 + 20;
    const radius = 150;
  
    ctx.fillStyle = '#1D63FF';
    ctx.beginPath();
    ctx.arc(circleX, circleY, radius, 0, 2 * Math.PI);
    ctx.fill();
  
    // Texto en el círculo
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '20px Arial';
  
    const maxTextWidth = radius * 1.6;
    const lineHeight = 26;
  
    const wrapText = (ctx, text, x, y, maxWidth, lineHeight) => {
      const words = String(text).trim().split(/\s+/).flatMap((word) => {
        if (ctx.measureText(word).width <= maxWidth) return [word];
        const pieces = [];
        let piece = '';
        for (const character of word) {
          if (piece && ctx.measureText(piece + character).width > maxWidth) {
            pieces.push(piece);
            piece = character;
          } else {
            piece += character;
          }
        }
        if (piece) pieces.push(piece);
        return pieces;
      });
      let line = '';
      const lines = [];
  
      for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + ' ';
        const metrics = ctx.measureText(testLine);
        const testWidth = metrics.width;
  
        if (testWidth > maxWidth && n > 0) {
          lines.push(line.trim());
          line = words[n] + ' ';
        } else {
          line = testLine;
        }
      }
      lines.push(line.trim());
  
      const totalHeight = lines.length * lineHeight;
      let startY = y - totalHeight / 2 + lineHeight / 2;
  
      for (let i = 0; i < lines.length; i++) {
        ctx.fillText(lines[i], x, startY + i * lineHeight);
      }
    };
  
    wrapText(ctx, option, circleX, circleY - 20, maxTextWidth, lineHeight);
  
    // Firma visual
    ctx.font = '18px Arial';
    ctx.fillText('DOMCHOOSE', circleX, circleY + 65);
  
    // Convertir a Blob
    return new Promise((resolve, reject) => {
      canvas.toBlob(async (blob) => {
        if (!blob) {
          reject(new Error('No se pudo crear la imagen.'));
          return;
        }
  
        const safeName = encodeURIComponent(String(option).slice(0, 80)).replace(/%/g, '_') || 'domchoose';
        const file = typeof File !== 'undefined' ? new File([blob], `${safeName}.png`, { type: 'image/png' }) : null;
  
        // Intentar compartir
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({
              title: `Mi elección: ${option}`,
              text: `La opción elegida en DomChoose es: ${option}`,
              files: [file],
            });
          } catch (error) {
            if (error.name !== 'AbortError') reject(error);
            else resolve();
          }
        } else {
          try {
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `${safeName}.png`;
            link.click();
            window.setTimeout(() => URL.revokeObjectURL(url), 1000);
          } catch (error) {
            reject(error);
            return;
          }
          resolve();
        }
      }, 'image/png');
    });
  }
