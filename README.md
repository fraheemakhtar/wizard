# Multi-Step Form Wizard - Angular

A comprehensive Angular application demonstrating advanced form concepts including Material Stepper, Reactive Forms, Custom Validators, and Dynamic Forms.

## 🎯 Concepts Demonstrated

### 1. **Stepper (Material Stepper)**
- Horizontal stepper with 5 steps
- Linear progression (must complete each step)
- Visual step indicators with icons
- Navigation between steps

### 2. **Reactive Forms**
- FormBuilder for constructing forms
- FormGroup for organizing related controls
- FormControl for individual fields
- Comprehensive form validation

### 3. **Custom Validators**
- **ageRangeValidator**: Validates age between 18-100
- **phoneValidator**: US phone number format validation
- **passwordStrengthValidator**: Enforces strong passwords (uppercase, lowercase, number, special char, 8+ length)
- **confirmPasswordValidator**: Ensures password match
- **urlValidator**: Validates proper URL format
- **postalCodeValidator**: US postal code validation (12345 or 12345-6789)
- **noWhitespaceValidator**: Prevents whitespace in usernames

### 4. **Dynamic Forms**
- **Dynamic Address Fields**: Add/remove custom address fields at runtime using FormArray
- **Conditional Social Media Fields**: Dynamically add multiple social media profiles

### 5. **Form Builder**
- All forms constructed using Angular's FormBuilder service
- Nested form groups for organization
- FormArray for dynamic field collections

## 📋 Form Steps

### Step 1: Personal Information
- First Name & Last Name (required, 2-50 characters)
- Email (required, valid email format)
- Age (required, must be 18-100)
- Phone Number (required, valid phone format)

### Step 2: Account Information
- Username (required, 4+ characters, no whitespace)
- Password (required, must meet strength requirements)
- Confirm Password (required, must match password)

### Step 3: Address Information
- Street Address (required)
- City & State (required)
- Postal Code (required, US format)
- Country (required, dropdown selection)
- **Dynamic Additional Fields** (optional, add custom key-value pairs)

### Step 4: Preferences
- Newsletter subscription (checkbox)
- Notifications (checkbox)
- Interests (multi-select dropdown)
- **Conditional Website Field** (appears when checkbox is checked, URL validation)
- **Conditional Social Media Fields** (dynamic array, add multiple platforms)

### Step 5: Review & Submit
- Review all entered information
- Submit the complete form
- Display submitted data in JSON format

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation

1. **Install dependencies**
   ```powershell
   npm install
   ```

2. **Start the development server**
   ```powershell
   npm start
   ```

3. **Open your browser**
   Navigate to `http://localhost:4200`

### Build for Production
```powershell
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## 🏗️ Project Structure

```
src/
├── app/
│   ├── components/
│   │   └── form-wizard/
│   │       ├── form-wizard.component.ts    # Main wizard logic
│   │       ├── form-wizard.component.html   # Stepper template
│   │       └── form-wizard.component.css    # Wizard styling
│   ├── validators/
│   │   └── custom-validators.ts             # All custom validators
│   ├── app.component.*                      # Root component
│   └── app.module.ts                        # App module with imports
├── index.html                               # Entry HTML
├── main.ts                                  # Bootstrap file
└── styles.css                               # Global styles
```

## 🎨 Features Highlights

### Custom Validators in Action
- **Age Range**: Prevents users under 18 or over 100
- **Phone Format**: Accepts formats like (123) 456-7890, 123-456-7890
- **Password Strength**: Real-time feedback on password requirements
- **Password Match**: Instant validation of password confirmation
- **Postal Code**: US format validation with optional +4 extension
- **URL Validation**: Proper URL format check for website field

### Dynamic Forms
- **Add/Remove Fields**: Users can add custom address fields dynamically
- **Social Media Profiles**: Add multiple social media accounts as needed
- **Conditional Rendering**: Fields appear/disappear based on checkbox states

### Form State Management
- Real-time validation feedback
- Error messages appear on touch/dirty states
- Step progression blocked until valid
- Complete form reset functionality

## 🛠️ Technologies Used

- **Angular 17**: Latest Angular framework
- **Angular Material**: UI component library
- **Reactive Forms**: Form management
- **TypeScript**: Type-safe development
- **RxJS**: Reactive programming for form changes

## 📝 Key Code Examples

### Custom Validator Implementation
```typescript
export function ageRangeValidator(min: number, max: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const age = parseInt(control.value, 10);
    if (age < min || age > max) {
      return { ageRange: { min, max, actual: age } };
    }
    return null;
  };
}
```

### Dynamic FormArray Usage
```typescript
addSocialMediaField(): void {
  const socialGroup = this.formBuilder.group({
    platform: ['', Validators.required],
    handle: ['', Validators.required]
  });
  this.socialMediaArray.push(socialGroup);
}
```

### Conditional Validation
```typescript
this.preferencesForm.get('hasWebsite')?.valueChanges.subscribe(value => {
  const websiteControl = this.preferencesForm.get('website');
  if (value) {
    websiteControl?.setValidators([Validators.required, urlValidator()]);
  } else {
    websiteControl?.clearValidators();
  }
  websiteControl?.updateValueAndValidity();
});
```

## 🎓 Learning Outcomes

After exploring this project, you'll understand:
- How to create multi-step forms with Material Stepper
- Implementing and using custom validators
- Working with FormBuilder, FormGroup, and FormArray
- Creating dynamic forms that adapt to user input
- Conditional form fields and validation
- Best practices for reactive forms in Angular
- Error handling and user feedback in forms

## 🤝 Contributing

Feel free to fork this project and customize it for your needs. This serves as a comprehensive template for complex form scenarios.

## 📄 License

MIT License - feel free to use this project for learning and development.

---

**Happy Coding! 🚀**
