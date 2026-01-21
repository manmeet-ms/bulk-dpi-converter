# 📐 Bulk DPI Converter

> Browser-based tool for batch converting image DPI (dots per inch) with real-time preview and efficient processing.

[![React](https://img.shields.io/badge/React-19.0-blue)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-purple)](https://vitejs.dev/)
[![PWA](https://img.shields.io/badge/PWA-Ready-green)](https://web.dev/progressive-web-apps/)

---

## 🌟 Philosophy

**Bulk DPI Converter** believes that image processing tools should be:

- **Accessible** - No expensive software subscriptions; works in any browser
- **Fast** - Process multiple images simultaneously with real-time preview
- **Private** - All processing happens locally; your images never leave your device
- **Simple** - No learning curve; intuitive interface for everyone
- **Offline-Capable** - PWA architecture means it works without internet

Perfect for designers, photographers, and content creators who need quick DPI adjustments without complex software.

---

## 🎯 Problems We Solve

### For Designers & Creatives:
- ❌ **Expensive Software** - No need for Photoshop just to change DPI
- ✅ **Solution:** Free, browser-based tool

- ❌ **Batch Processing Complexity** - Changing DPI for hundreds of images takes forever manually
- ✅ **Solution:** Upload multiple images, process all at once

- ❌ **Privacy Concerns** - Uploading images to online converters risks privacy
- ✅ **Solution:** 100% client-side processing; images stay on your device

- ❌ **Quality Loss** - Some tools re-compress images, losing quality
- ✅ **Solution:** Metadata-only changes preserve original image quality

### For Print Professionals:
- 📄 **Print Requirements** - Printers often require specific DPI (300 for print, 72 for web)
- 📏 **Batch Jobs** - Converting DPI for entire photo sets or design projects
- 💾 **Metadata Management** - Updating image metadata without re-encoding

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** React 19.0 with Vite 6.0
- **Language:** JavaScript/TypeScript
- **Styling:** Tailwind CSS 4.x
- **UI Components:** Shadcn/UI with Radix UI primitives
- **Routing:** TanStack Router
- **State Management:** Redux Toolkit
- **Forms:** React Hook Form + Zod validation
- **PWA:** Vite PWA Plugin with Workbox

### Image Processing
- **Canvas API** - HTML5 Canvas for image manipulation
- **File API** - Browser-native file handling
- **Blob API** - Efficient binary data processing
- **Worker Threads** - Offload processing from main thread (planned)

### Features
- 📁 **Drag & Drop** - Upload images via drag-and-drop
- 🔄 **Batch Processing** - Handle multiple images simultaneously
- 👁️ **Real-time Preview** - See changes before downloading
- 💾 **Multiple Formats** - Support for JPEG, PNG, WebP, and more
- 📊 **Progress Tracking** - Visual progress for large batches
- 💿 **Offline Mode** - Full functionality without internet  
- 🎨 **Dark Mode** - Eye-friendly interface

---

## 🚀 Getting Started

### Using the Web App

1. Visit the deployed app (link when available)
2. Upload images or drag-and-drop
3. Set target DPI (72 for web, 300 for print, or custom)
4. Preview changes
5. Download converted images

### Development Setup

```bash
# Clone repository
git clone <repository-url>
cd Bulk_DPI_Converter

# Install dependencies
npm install
# or
bun install

# Generate PWA assets
npm run generate-pwa-icons

# Start development server
npm run dev
```

Visit `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
Bulk_DPI_Converter/
├── src/
│   ├── components/
│   │   ├── ui/              # Shadcn UI components
│   │   ├── ImageUploader/   # Drag-and-drop upload
│   │   ├── DPIControls/     # DPI selection interface
│   │   ├── ImagePreview/    # Before/after preview
│   │   └── DownloadManager/ # Batch download
│   ├── routes/              # TanStack Router routes
│   ├── lib/
│   │   ├── dpiConverter.js  # Core DPI conversion logic
│   │   └── utils.js         # Helper functions
│   ├── App.jsx
│   └── main.jsx
├── public/
│   └── icons/               # PWA icons
└── package.json
```

---

## 🌐 Key Features

### 1. **Bulk Upload & Processing**
- Upload multiple images at once
- Process them simultaneously
- Automatic queue management
- Progress indicators for each file

### 2. **DPI Conversion Engine**
- Metadata-only changes (no quality loss)
- Support for common DPI values:
  - 72 DPI (web standard)
  - 150 DPI (draft print)
  - 300 DPI (professional print)
  - 600 DPI (high-quality print)
  - Custom DPI input

### 3. **Real-time Preview**
- Before/after comparison
- Zoom controls
- Image dimensions display
- File size comparison

### 4. **Smart Download**
- Download individually or as ZIP
- Preserve original filenames
- Automatic file naming (with DPI suffix)
- Progress tracking for large batches

### 5. **Format Support**
- JPEG/JPG
- PNG
- WebP
- GIF (static)
- BMP
- TIFF (planned)

### 6. **PWA Features**
- Install as desktop/mobile app
- Offline functionality
- Fast loading with caching
- Native-like experience

---

## 💻 How It Works

### DPI Conversion Process

1. **Image Upload**
   - Read file using File API
   - Extract current metadata (EXIF)
   - Display in preview

2. **DPI Calculation**
   ```javascript
   newWidth = (originalWidth / originalDPI) * targetDPI
   newHeight = (originalHeight / originalDPI) * targetDPI
   ```

3. **Metadata Update**
   - Update EXIF DPI metadata
   - Preserve other metadata (creation date, camera info, etc.)
   - No re-compression of image data

4. **Export**
   - Create new Blob with updated metadata
   - Generate download link
   - Cleanup memory

---

## 🎯 Use Cases

- **Web Optimization** - Convert high-DPI images to 72 DPI for faster web loading
- **Print Preparation** - Batch convert images to 300 DPI for professional printing
- **Photography** - Adjust DPI for photo printing services
- **Graphic Design** - Prepare assets for different mediums
- **Document Scanning** - Standardize DPI for scanned documents
- **E-commerce** - Optimize product images for online stores

---

## 🔧 Common DPI Standards

| Use Case | Recommended DPI |
|----------|----------------|
| Web Display | 72-96 DPI |
| Email Attachments | 72 DPI |
| Draft Printing | 150 DPI |
| Professional Print | 300 DPI |
| High-Quality Print | 600 DPI |
| Large Format Print | 150-300 DPI |

---

## 🤝 Contributing

Contributions welcome! Help make DPI conversion easier for everyone.

### Ideas:
- [ ] Web Worker support for large batches
- [ ] TIFF format support
- [ ] RAW image support
- [ ] Dimension resizing alongside DPI
- [ ] Watermark addition
- [ ] Image compression options
- [ ] Cloud storage integration (optional)
- [ ] Command-line interface

---

## 📜 License

MIT License

---

## 🎯 Roadmap

- [x] Basic DPI conversion
- [x] Batch processing
- [x] Real-time preview
- [x] PWA support
- [ ] Web Workers for performance
- [ ] Advanced metadata editing
- [ ] Image optimization features
- [ ] Browser extension
- [ ] API for developers

---

## 📞 Call to Action

### 🎨 For Designers
**Stop opening Photoshop just to change DPI.** Process entire folders in seconds.

👉 **[Try It Now](#)** - No installation required

### 📸 For Photographers
**Prepare your portfolio for print** with batch DPI conversion.

👉 **[Convert Images](#)**

### 💻 For Developers
**Integrate DPI conversion** into your workflows.

👉 **[View on GitHub](#)**

---

## 💬 Support

- 🐛 Issues: GitHub Issues
- 💡 Feature Requests: GitHub Discussions
- 📧 Email: [Your Email]

---

**Process smarter, not harder. 📐✨**
