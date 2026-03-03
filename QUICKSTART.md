# 🚀 Quick Start Guide

## Installation & Running

### Step 1: Install Dependencies
Open PowerShell in this directory and run:

```powershell
npm install
```

This will install all required Angular packages and dependencies. It may take a few minutes.

### Step 2: Start Development Server
Once installation is complete, start the dev server:

```powershell
npm start
```

The server will start on `http://localhost:4200`

### Step 3: Open in Browser
Navigate to: **http://localhost:4200**

---

## 🧪 Testing the Application

### Step 1: Personal Information
- Fill in your name (minimum 2 characters)
- Enter a valid email address
- Age must be between 18 and 100
- Phone number format: (123) 456-7890 or 123-456-7890

### Step 2: Account
- Username: minimum 4 characters, no spaces
- Password must contain:
  - At least 8 characters
  - One uppercase letter
  - One lowercase letter
  - One number
  - One special character (!@#$%^&*)
- Confirm password must match

### Step 3: Address
- Fill in all required address fields
- **Try the dynamic fields**: Click "Add Custom Field" to add additional address information
- Each custom field requires both a name and value

### Step 4: Preferences
- Select your interests from the dropdown
- **Try conditional fields**: 
  - Check "I have a website" to see the URL field appear (with validation)
  - Check "Add social media profiles" to add dynamic social media fields
- You can add multiple social media profiles

### Step 5: Review & Submit
- Review all your entered information
- Click Submit to see the final data in JSON format
- Click "Start Over" to reset the wizard

---

## 🎯 Key Features to Try

### Dynamic Forms
1. **Address Step**: Add custom fields (e.g., "Apartment", "Building Name")
2. **Preferences Step**: Add multiple social media profiles
3. Each can be added/removed dynamically

### Custom Validation
Try entering invalid data to see custom validators in action:
- Age outside 18-100 range
- Invalid phone format
- Weak password
- Mismatched passwords
- Invalid postal code
- Invalid URL format

### Reactive Forms
- Notice real-time validation feedback
- Errors appear when you touch/modify fields
- Step navigation is blocked until form is valid

---

## 🛠️ Development Commands

```powershell
# Start development server
npm start

# Build for production
npm run build

# Run in watch mode (auto-rebuild on changes)
npm run watch
```

---

## 📁 Project Structure Overview

```
src/
├── app/
│   ├── components/
│   │   └── form-wizard/          # Main wizard component
│   │       ├── *.ts               # Component logic
│   │       ├── *.html             # Template (stepper)
│   │       └── *.css              # Styling
│   ├── validators/
│   │   └── custom-validators.ts  # All custom validators
│   ├── app.component.*           # Root component
│   └── app.module.ts             # Module configuration
├── index.html                    # Entry point
├── main.ts                       # Bootstrap
└── styles.css                    # Global styles
```

---

## 🐛 Common Issues

### Port Already in Use
If port 4200 is already in use:
```powershell
npm start -- --port 4201
```

### Compilation Errors
If you see TypeScript errors, make sure you're using:
- Node.js v18 or higher
- npm v9 or higher

Check versions:
```powershell
node --version
npm --version
```

### Module Not Found
If you see "module not found" errors:
```powershell
# Clean installation
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm install
```

---

## 📚 Learning Path

1. **Start Here**: Read [README.md](README.md) for project overview
2. **Deep Dive**: Read [CONCEPTS.md](CONCEPTS.md) for detailed explanations
3. **Explore Code**: Look at the files in this order:
   - `src/app/validators/custom-validators.ts` - See how custom validators work
   - `src/app/components/form-wizard/form-wizard.component.ts` - Main logic
   - `src/app/components/form-wizard/form-wizard.component.html` - Template with stepper

---

## ✨ What You'll Learn

- ✅ Material Stepper implementation
- ✅ Reactive Forms with FormBuilder
- ✅ Custom validators creation and usage
- ✅ Dynamic form fields with FormArray
- ✅ Conditional form validation
- ✅ Form state management
- ✅ Error handling and display
- ✅ Best practices for complex forms

---

## 🤔 Need Help?

- Check [CONCEPTS.md](CONCEPTS.md) for detailed explanations
- Review inline code comments
- Check the browser console for error messages
- Ensure all dependencies are installed

---

**Enjoy building with Angular! 🎉**
