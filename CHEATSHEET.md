# Angular Multi-Step Form Wizard - Code Cheat Sheet

Quick reference for all major concepts with code snippets.

---

## 📦 Module Imports

```typescript
// app.module.ts
import { ReactiveFormsModule } from '@angular/forms';
import { MatStepperModule } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@NgModule({
  imports: [
    ReactiveFormsModule,
    MatStepperModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ]
})
```

---

## 🎯 Stepper Template

```html
<!-- Basic stepper structure -->
<mat-stepper orientation="horizontal" linear>
  <mat-step [stepControl]="formGroup1" label="Step 1">
    <form [formGroup]="formGroup1">
      <!-- Form fields -->
      <button mat-button matStepperNext>Next</button>
    </form>
  </mat-step>
  
  <mat-step [stepControl]="formGroup2" label="Step 2">
    <form [formGroup]="formGroup2">
      <!-- Form fields -->
      <button mat-button matStepperPrevious>Back</button>
      <button mat-button matStepperNext>Next</button>
    </form>
  </mat-step>
</mat-stepper>
```

---

## 🏗️ Form Builder Basics

```typescript
// Component setup
constructor(private formBuilder: FormBuilder) {}

ngOnInit() {
  // Single control
  const control = this.formBuilder.control('defaultValue', Validators.required);
  
  // Form group
  this.myForm = this.formBuilder.group({
    field1: ['', Validators.required],
    field2: ['default', [Validators.required, Validators.minLength(3)]],
    field3: ['', [Validators.required, Validators.email]]
  });
  
  // Form array
  this.myForm = this.formBuilder.group({
    items: this.formBuilder.array([])
  });
}
```

---

## ✅ Custom Validators

### Basic Template

```typescript
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function myValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    
    const isValid = /* your validation logic */;
    return isValid ? null : { errorKey: true };
  };
}
```

### With Parameters

```typescript
export function rangeValidator(min: number, max: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = parseInt(control.value, 10);
    if (value < min || value > max) {
      return { range: { min, max, actual: value } };
    }
    return null;
  };
}
```

### Regex Validator

```typescript
export function patternValidator(pattern: RegExp, errorKey: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    const valid = pattern.test(control.value);
    return valid ? null : { [errorKey]: true };
  };
}
```

### Cross-Field Validator

```typescript
export function matchFieldValidator(fieldName: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.parent) return null;
    const matchField = control.parent.get(fieldName);
    if (!matchField) return null;
    return matchField.value === control.value ? null : { mismatch: true };
  };
}
```

---

## 🔄 Dynamic Forms with FormArray

### Setup

```typescript
// In ngOnInit
this.myForm = this.formBuilder.group({
  dynamicFields: this.formBuilder.array([])
});

// Getter
get dynamicFieldsArray(): FormArray {
  return this.myForm.get('dynamicFields') as FormArray;
}
```

### Add Field

```typescript
addField(): void {
  const fieldGroup = this.formBuilder.group({
    name: ['', Validators.required],
    value: ['', Validators.required]
  });
  this.dynamicFieldsArray.push(fieldGroup);
}
```

### Remove Field

```typescript
removeField(index: number): void {
  this.dynamicFieldsArray.removeAt(index);
}
```

### Template

```html
<div formArrayName="dynamicFields">
  <div *ngFor="let field of dynamicFieldsArray.controls; let i = index" 
       [formGroupName]="i">
    <input formControlName="name">
    <input formControlName="value">
    <button (click)="removeField(i)">Remove</button>
  </div>
</div>
<button (click)="addField()">Add</button>
```

---

## 🎛️ Conditional Forms

### Show/Hide Based on Checkbox

```typescript
// Component
showExtraField = false;

ngOnInit() {
  this.myForm = this.formBuilder.group({
    hasExtra: [false],
    extraField: ['']
  });
  
  this.myForm.get('hasExtra')?.valueChanges.subscribe((value: boolean) => {
    this.showExtraField = value;
    const extraControl = this.myForm.get('extraField');
    if (value) {
      extraControl?.setValidators([Validators.required]);
    } else {
      extraControl?.clearValidators();
      extraControl?.setValue('');
    }
    extraControl?.updateValueAndValidity();
  });
}
```

```html
<!-- Template -->
<mat-checkbox formControlName="hasExtra">Show extra field</mat-checkbox>
<mat-form-field *ngIf="showExtraField">
  <input matInput formControlName="extraField">
</mat-form-field>
```

---

## 🚨 Error Handling

### Check for Errors

```typescript
hasError(form: FormGroup, fieldName: string): boolean {
  const control = form.get(fieldName);
  return !!(control && control.invalid && (control.dirty || control.touched));
}
```

### Get Error Message

```typescript
getErrorMessage(form: FormGroup, fieldName: string): string {
  const control = form.get(fieldName);
  if (!control?.errors) return '';
  
  if (control.errors['required']) return 'This field is required';
  if (control.errors['email']) return 'Invalid email';
  if (control.errors['minlength']) {
    return `Min length: ${control.errors['minlength'].requiredLength}`;
  }
  if (control.errors['customError']) return 'Custom error message';
  
  return 'Invalid input';
}
```

### Template

```html
<mat-form-field>
  <input matInput formControlName="email">
  <mat-error *ngIf="hasError(myForm, 'email')">
    {{ getErrorMessage(myForm, 'email') }}
  </mat-error>
</mat-form-field>
```

---

## 📝 Form Submission

```typescript
onSubmit(): void {
  if (this.myForm.invalid) {
    // Mark all fields as touched to show errors
    Object.keys(this.myForm.controls).forEach(key => {
      this.myForm.get(key)?.markAsTouched();
    });
    return;
  }
  
  // Get form data
  const formData = this.myForm.value;
  console.log('Submitted:', formData);
  
  // Send to API
  // this.apiService.submit(formData).subscribe(...);
}
```

---

## 🔍 Form Value Access

```typescript
// Get entire form value
const allValues = this.myForm.value;

// Get specific field value
const email = this.myForm.get('email')?.value;

// Get nested field value
const city = this.myForm.get('address.city')?.value;

// Set value
this.myForm.get('email')?.setValue('test@example.com');

// Patch multiple values
this.myForm.patchValue({
  firstName: 'John',
  lastName: 'Doe'
});

// Reset form
this.myForm.reset();
```

---

## 🎨 Material Form Field

```html
<!-- Basic form field -->
<mat-form-field appearance="outline">
  <mat-label>Email</mat-label>
  <input matInput formControlName="email" placeholder="Enter email">
  <mat-icon matSuffix>email</mat-icon>
  <mat-hint>We'll never share your email</mat-hint>
  <mat-error *ngIf="hasError(myForm, 'email')">
    {{ getErrorMessage(myForm, 'email') }}
  </mat-error>
</mat-form-field>

<!-- Select -->
<mat-form-field appearance="outline">
  <mat-label>Country</mat-label>
  <mat-select formControlName="country">
    <mat-option *ngFor="let c of countries" [value]="c.code">
      {{ c.name }}
    </mat-option>
  </mat-select>
</mat-form-field>

<!-- Multi-select -->
<mat-form-field appearance="outline">
  <mat-label>Interests</mat-label>
  <mat-select formControlName="interests" multiple>
    <mat-option *ngFor="let interest of interestList" [value]="interest">
      {{ interest }}
    </mat-option>
  </mat-select>
</mat-form-field>

<!-- Checkbox -->
<mat-checkbox formControlName="agree">
  I agree to terms
</mat-checkbox>

<!-- Radio buttons -->
<mat-radio-group formControlName="gender">
  <mat-radio-button value="male">Male</mat-radio-button>
  <mat-radio-button value="female">Female</mat-radio-button>
</mat-radio-group>
```

---

## 🧪 Common Validator Combinations

```typescript
// Email with required
email: ['', [Validators.required, Validators.email]]

// Password
password: ['', [
  Validators.required,
  Validators.minLength(8),
  passwordStrengthValidator()
]]

// Username
username: ['', [
  Validators.required,
  Validators.minLength(4),
  Validators.maxLength(20),
  noWhitespaceValidator()
]]

// Age
age: ['', [
  Validators.required,
  Validators.min(18),
  Validators.max(100)
]]

// URL
website: ['', [Validators.required, urlValidator()]]

// Phone
phone: ['', [Validators.required, phoneValidator()]]
```

---

## 🔄 Form State

```typescript
// Check if form/control is valid
this.myForm.valid
this.myForm.get('email')?.valid

// Check if form/control is invalid
this.myForm.invalid

// Check if user interacted
this.myForm.touched
this.myForm.dirty

// Check pristine (not modified)
this.myForm.pristine

// Get errors
this.myForm.get('email')?.errors

// Form status
this.myForm.status // 'VALID' | 'INVALID' | 'PENDING' | 'DISABLED'
```

---

## 🎯 Quick Tips

1. **Always use FormBuilder** - cleaner syntax
2. **Create custom validators** for reusability
3. **Use FormArray** for dynamic fields
4. **Listen to valueChanges** for reactive behavior
5. **Mark as touched** to show validation on submit
6. **Use mat-error** for user-friendly messages
7. **Test edge cases** in custom validators
8. **Clear validators** when hiding conditional fields

---

## 📊 Validation Flow

```
User Input → FormControl → Validators → Validation Result
                                              ↓
                                        Update UI
                                              ↓
                                    Enable/Disable Submit
```

---

**Keep this cheat sheet handy for quick reference! 📖**
