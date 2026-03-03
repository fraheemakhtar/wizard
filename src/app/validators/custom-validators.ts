import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Custom Validator: Age must be between min and max
 */
export function ageRangeValidator(min: number, max: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }
    const age = parseInt(control.value, 10);
    if (isNaN(age)) {
      return { invalidAge: true };
    }
    if (age < min || age > max) {
      return { ageRange: { min, max, actual: age } };
    }
    return null;
  };
}

/**
 * Custom Validator: Phone number format validation
 */
export function phoneValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }
    const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    const valid = phoneRegex.test(control.value);
    return valid ? null : { invalidPhone: true };
  };
}

/**
 * Custom Validator: Password strength validation
 */
export function passwordStrengthValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }
    const value = control.value;
    const hasNumber = /[0-9]/.test(value);
    const hasUpper = /[A-Z]/.test(value);
    const hasLower = /[a-z]/.test(value);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(value);
    const valid = hasNumber && hasUpper && hasLower && hasSpecial && value.length >= 8;
    
    if (!valid) {
      return {
        passwordStrength: {
          hasNumber,
          hasUpper,
          hasLower,
          hasSpecial,
          minLength: value.length >= 8
        }
      };
    }
    return null;
  };
}

/**
 * Custom Validator: Confirm password match
 */
export function confirmPasswordValidator(passwordField: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.parent || !control.value) {
      return null;
    }
    const password = control.parent.get(passwordField);
    if (!password) {
      return null;
    }
    return password.value === control.value ? null : { passwordMismatch: true };
  };
}

/**
 * Custom Validator: URL validation
 */
export function urlValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }
    try {
      new URL(control.value);
      return null;
    } catch {
      return { invalidUrl: true };
    }
  };
}

/**
 * Custom Validator: Postal code validation (US format)
 */
export function postalCodeValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }
    const postalCodeRegex = /^\d{5}(-\d{4})?$/;
    const valid = postalCodeRegex.test(control.value);
    return valid ? null : { invalidPostalCode: true };
  };
}

/**
 * Custom Validator: No whitespace allowed
 */
export function noWhitespaceValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }
    const hasWhitespace = /\s/.test(control.value);
    return hasWhitespace ? { hasWhitespace: true } : null;
  };
}
