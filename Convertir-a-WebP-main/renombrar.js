const fs = require('fs');
const path = require('path');

const folder = "./webp";

fs.readdir(folder, (err, files) => {
  if (err) throw err;

  files.forEach(file => {
    const ext = path.extname(file);
    const name = path.basename(file, ext);

    // Tomar solo hasta el segundo bloque separado por guiones
    const parts = name.split('-');
    if (parts.length >= 2) {
      const newName = `${parts[0]}-${parts[1]}${ext}`;
      const oldPath = path.join(folder, file);
      const newPath = path.join(folder, newName);

      fs.rename(oldPath, newPath, (err) => {
        if (err) {
          console.error(`❌ Error al renombrar ${file}:`, err);
        } else {
          console.log(`✅ Renombrado: ${file} → ${newName}`);
        }
      });
    } else {
      console.log(`⚠️ No se renombró (no coincide el formato): ${file}`);
    }
  });
});