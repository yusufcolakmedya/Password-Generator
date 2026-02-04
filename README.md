# 🔐 Password Generator

A desktop password generator application built with Electron.

![Password Generator](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-ISC-green)
![Electron](https://img.shields.io/badge/electron-40.1.0-brightgreen)

## ✨ Features

- 🎨 Dark theme with glassmorphism design
- 🔒 Customizable length (6-64 characters) and character types
- 🚫 Option to exclude ambiguous characters (`i`, `l`, `1`, `L`, `o`, `0`, `O`)
- 📊 Password strength meter
- 📝 Password history (last 18 passwords)
- 📋 Copy to clipboard
- 🌍 Turkish and English support
- 🖥️ Cross-platform (Windows, macOS, Linux)

## 📥 Installation

### Download
1. Go to [Releases](https://github.com/yusufcolakmedya/Password-Generator/releases)
2. Download for your platform:
   - **Windows:** `Password Generator.exe` (portable) or `Password Generator Setup.exe` (installer)
   - **macOS/Linux:** Coming soon

### Run
- **Windows Portable:** Double-click the `.exe` file
- **Windows Installer:** Run the setup

## 🛠️ Build from Source

```bash
# Clone the repository
git clone https://github.com/yusufcolakmedya/Password-Generator.git
cd Password-Generator

# Install dependencies
npm install

# Run in development mode
npm start

# Build for Windows (on Windows)
npm run build

# Build for specific platforms (requires respective OS)
npm run build:win    # Windows only
npm run build:mac    # macOS only
npm run build:linux  # Linux only
```

**Note:** You can only build for the platform you're currently on. To build for all platforms, use CI/CD (GitHub Actions) or build on each system separately.

## 🎯 Usage

1. Set password length using the slider (6-64 characters)
2. Select character types (uppercase, lowercase, numbers, symbols)
3. Enable "Exclude Ambiguous Characters" if needed
4. Click refresh button or press Space/Enter to generate
5. Copy with the copy button or Ctrl+C

## 🖼️ Screenshots

*Coming soon...*

## 🧑‍💻 Tech Stack

- **[Electron](https://www.electronjs.org/)** - Desktop application framework
- **[Electron Builder](https://www.electron.build/)** - Build and distribution
- **HTML/CSS/JavaScript** - Frontend (no frameworks)
- **Custom CSS** - Glassmorphism and modern UI design

## 📄 License

This project is licensed under the ISC License.

## ☕ Support

If you find this useful, consider buying me a coffee.

[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-☕-FFDD57?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/yusufcolakmedya)

Your support helps me keep this and future projects free and open source! 🙏

## 🔗 Links

- **GitHub:** [github.com/yusufcolakmedya](https://github.com/yusufcolakmedya)
- **Website:** [yusufcolakmedya.com.tr](https://www.yusufcolakmedya.com.tr)

---

Made with ❤️ by [Yusuf Çolak](https://github.com/yusufcolakmedya)
