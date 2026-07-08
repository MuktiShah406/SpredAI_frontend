import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

function walkAndReplace(dir) {
  const files = fs.readdirSync(dir)
  for (const file of files) {
    const filePath = path.join(dir, file)
    if (fs.statSync(filePath).isDirectory()) {
      walkAndReplace(filePath)
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      let content = fs.readFileSync(filePath, 'utf8')
      content = content.replace(/police/g, 'temple')
      content = content.replace(/Police/g, 'Temple')
      content = content.replace(/blue-/g, 'green-')
      content = content.replace(/slate-/g, 'neutral-')
      fs.writeFileSync(filePath, content)
    }
  }
}

walkAndReplace(path.join(__dirname, 'src/pages/temple'))

const layoutContent = fs.readFileSync(path.join(__dirname, 'src/components/layout/PoliceLayout.tsx'), 'utf8')
let templeLayout = layoutContent
  .replace(/police/g, 'temple')
  .replace(/Police/g, 'Temple')
  .replace(/blue-/g, 'green-')
  .replace(/slate-/g, 'neutral-')
  .replace(/ShieldAlert/g, 'Building')

fs.writeFileSync(path.join(__dirname, 'src/components/layout/TempleLayout.tsx'), templeLayout)
import fs from 'fs'
import path from 'path'

function walkAndReplace(dir) {
  const files = fs.readdirSync(dir)
  for (const file of files) {
    const filePath = path.join(dir, file)
    if (fs.statSync(filePath).isDirectory()) {
      walkAndReplace(filePath)
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      let content = fs.readFileSync(filePath, 'utf8')
      content = content.replace(/police/g, 'temple')
      content = content.replace(/Police/g, 'Temple')
      content = content.replace(/blue-/g, 'green-')
      content = content.replace(/slate-/g, 'neutral-')
      // For any specific "PolicePage" it's now "TemplePage".
      fs.writeFileSync(filePath, content)
    }
  }
}

walkAndReplace(path.join(__dirname, 'src/pages/temple'))

const layoutContent = fs.readFileSync(path.join(__dirname, 'src/components/layout/PoliceLayout.tsx'), 'utf8')
let templeLayout = layoutContent
  .replace(/police/g, 'temple')
  .replace(/Police/g, 'Temple')
  .replace(/blue-/g, 'green-')
  .replace(/slate-/g, 'neutral-')

fs.writeFileSync(path.join(__dirname, 'src/components/layout/TempleLayout.tsx'), templeLayout)
