import { CommonModule } from "@angular/common";
import { Component, inject, signal } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";

@Component({
  selector: "app-login",
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: "./login.html",
  styleUrl: "./login.scss",
})
export class Login {
  private readonly fb = inject(FormBuilder);

  showPassword = signal(false);
  isSubmitting = signal(false);
  serverError = signal("");

  form = this.fb.nonNullable.group({
    email: ["", [Validators.required, Validators.email]],
    password: [
      "",
      [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(64),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/),
      ],
    ],
    rememberMe: [false],
  });

  get emailCtrl() {
    return this.form.controls.email;
  }

  get passwordCtrl() {
    return this.form.controls.password;
  }

  togglePasswordVisibility(): void {
    this.showPassword.update((v) => !v);
  }

  submit(): void {
    this.serverError.set("");

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);

    // Simulacion de login. Aqui debes llamar tu AuthService real.
    setTimeout(() => {
      const { email, password, rememberMe } = this.form.getRawValue();
      console.log("Login payload", { email, password, rememberMe });

      // Ejemplo de error backend
      if (email.toLowerCase() === "error@autoprime.com") {
        this.serverError.set("Credenciales incorrectas. Intenta nuevamente.");
        this.isSubmitting.set(false);
        return;
      }

      // Login exitoso (reemplaza con navegación real)
      this.isSubmitting.set(false);
      alert("Inicio de sesión exitoso");
    }, 900);
  }
}