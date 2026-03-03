import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray, FormControl } from '@angular/forms';
import {
  ageRangeValidator,
  phoneValidator,
  passwordStrengthValidator,
  confirmPasswordValidator,
  urlValidator,
  postalCodeValidator,
  noWhitespaceValidator
} from '../../validators/custom-validators';

interface DynamicField {
  name: string;
  value: string;
}

interface Country {
  name: string;
  code: string;
}

@Component({
  selector: 'app-form-wizard',
  templateUrl: './form-wizard.component.html',
  styleUrls: ['./form-wizard.component.css']
})
export class FormWizardComponent implements OnInit {
  // Form Groups for each step
  personalInfoForm!: FormGroup;
  accountForm!: FormGroup;
  addressForm!: FormGroup;
  preferencesForm!: FormGroup;

  // Data for selects
  countries: Country[] = [
    { name: 'United States', code: 'US' },
    { name: 'Canada', code: 'CA' },
    { name: 'United Kingdom', code: 'UK' },
    { name: 'Australia', code: 'AU' },
    { name: 'Germany', code: 'DE' },
    { name: 'France', code: 'FR' }
  ];

  states: string[] = ['California', 'Texas', 'Florida', 'New York', 'Illinois', 'Pennsylvania'];
  
  interests: string[] = ['Technology', 'Sports', 'Music', 'Travel', 'Reading', 'Gaming', 'Cooking', 'Photography'];

  // Dynamic form control
  showWebsite: boolean = false;
  showSocialMedia: boolean = false;

  // Submission status
  isSubmitted: boolean = false;
  submittedData: any = null;

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.initializeForms();
  }

  /**
   * Initialize all form groups using Form Builder
   */
  private initializeForms(): void {
    // Step 1: Personal Information with custom validators
    this.personalInfoForm = this.formBuilder.group({
      firstName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      lastName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      age: ['', [Validators.required, ageRangeValidator(18, 100)]],
      phone: ['', [Validators.required, phoneValidator()]]
    });

    // Step 2: Account Information with password validators
    this.accountForm = this.formBuilder.group({
      username: ['', [Validators.required, Validators.minLength(4), noWhitespaceValidator()]],
      password: ['', [Validators.required, passwordStrengthValidator()]],
      confirmPassword: ['', [Validators.required, confirmPasswordValidator('password')]]
    });

    // Step 3: Address Information (can be extended dynamically)
    this.addressForm = this.formBuilder.group({
      street: ['', [Validators.required]],
      city: ['', [Validators.required]],
      state: ['', [Validators.required]],
      postalCode: ['', [Validators.required, postalCodeValidator()]],
      country: ['', [Validators.required]],
      additionalFields: this.formBuilder.array([]) // Dynamic form array
    });

    // Step 4: Preferences (conditional fields)
    this.preferencesForm = this.formBuilder.group({
      newsletter: [false],
      notifications: [false],
      interests: [[]],
      hasWebsite: [false],
      website: [''],
      hasSocialMedia: [false],
      socialMedia: this.formBuilder.array([])
    });

    // Listen to conditional field changes
    this.preferencesForm.get('hasWebsite')?.valueChanges.subscribe((value: boolean) => {
      this.showWebsite = value;
      const websiteControl = this.preferencesForm.get('website');
      if (value) {
        websiteControl?.setValidators([Validators.required, urlValidator()]);
      } else {
        websiteControl?.clearValidators();
        websiteControl?.setValue('');
      }
      websiteControl?.updateValueAndValidity();
    });

    this.preferencesForm.get('hasSocialMedia')?.valueChanges.subscribe((value: boolean) => {
      this.showSocialMedia = value;
      const socialMediaArray = this.socialMediaArray;
      if (value && socialMediaArray.length === 0) {
        this.addSocialMediaField();
      } else if (!value) {
        socialMediaArray.clear();
      }
    });
  }

  /**
   * Get the dynamic additional fields form array
   */
  get additionalFieldsArray(): FormArray {
    return this.addressForm.get('additionalFields') as FormArray;
  }

  /**
   * Get the social media form array
   */
  get socialMediaArray(): FormArray {
    return this.preferencesForm.get('socialMedia') as FormArray;
  }

  /**
   * Add a dynamic field to address form
   */
  addAdditionalField(): void {
    const fieldGroup = this.formBuilder.group({
      fieldName: ['', Validators.required],
      fieldValue: ['', Validators.required]
    });
    this.additionalFieldsArray.push(fieldGroup);
  }

  /**
   * Remove a dynamic field from address form
   */
  removeAdditionalField(index: number): void {
    this.additionalFieldsArray.removeAt(index);
  }

  /**
   * Add a social media field
   */
  addSocialMediaField(): void {
    const socialGroup = this.formBuilder.group({
      platform: ['', Validators.required],
      handle: ['', Validators.required]
    });
    this.socialMediaArray.push(socialGroup);
  }

  /**
   * Remove a social media field
   */
  removeSocialMediaField(index: number): void {
    this.socialMediaArray.removeAt(index);
  }

  /**
   * Get error message for a form control
   */
  getErrorMessage(form: FormGroup, fieldName: string): string {
    const control = form.get(fieldName);
    if (!control || !control.errors) {
      return '';
    }

    if (control.errors['required']) {
      return 'This field is required';
    }
    if (control.errors['email']) {
      return 'Please enter a valid email address';
    }
    if (control.errors['minlength']) {
      return `Minimum length is ${control.errors['minlength'].requiredLength} characters`;
    }
    if (control.errors['maxlength']) {
      return `Maximum length is ${control.errors['maxlength'].requiredLength} characters`;
    }
    if (control.errors['ageRange']) {
      const { min, max } = control.errors['ageRange'];
      return `Age must be between ${min} and ${max}`;
    }
    if (control.errors['invalidPhone']) {
      return 'Please enter a valid phone number';
    }
    if (control.errors['passwordStrength']) {
      const errors = control.errors['passwordStrength'];
      const messages = [];
      if (!errors.minLength) messages.push('at least 8 characters');
      if (!errors.hasUpper) messages.push('one uppercase letter');
      if (!errors.hasLower) messages.push('one lowercase letter');
      if (!errors.hasNumber) messages.push('one number');
      if (!errors.hasSpecial) messages.push('one special character');
      return `Password must contain ${messages.join(', ')}`;
    }
    if (control.errors['passwordMismatch']) {
      return 'Passwords do not match';
    }
    if (control.errors['hasWhitespace']) {
      return 'No whitespace allowed';
    }
    if (control.errors['invalidPostalCode']) {
      return 'Please enter a valid US postal code (e.g., 12345 or 12345-6789)';
    }
    if (control.errors['invalidUrl']) {
      return 'Please enter a valid URL (e.g., https://example.com)';
    }

    return 'Invalid input';
  }

  /**
   * Check if a form control has an error
   */
  hasError(form: FormGroup, fieldName: string): boolean {
    const control = form.get(fieldName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  /**
   * Submit the complete wizard
   */
  onSubmit(): void {
    // Collect all form data
    this.submittedData = {
      personalInfo: this.personalInfoForm.value,
      account: {
        username: this.accountForm.value.username,
        // Don't include passwords in the display
      },
      address: this.addressForm.value,
      preferences: this.preferencesForm.value
    };

    this.isSubmitted = true;
    console.log('Form Submitted:', this.submittedData);
  }

  /**
   * Reset the entire wizard
   */
  resetWizard(): void {
    this.personalInfoForm.reset();
    this.accountForm.reset();
    this.addressForm.reset();
    this.preferencesForm.reset();
    this.additionalFieldsArray.clear();
    this.socialMediaArray.clear();
    this.isSubmitted = false;
    this.submittedData = null;
    this.showWebsite = false;
    this.showSocialMedia = false;
  }

  /**
   * Get JSON string for display
   */
  getJsonDisplay(data: any): string {
    return JSON.stringify(data, null, 2);
  }
}
