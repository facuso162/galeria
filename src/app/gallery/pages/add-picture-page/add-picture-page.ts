import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  FormGroup,
  FormControl,
} from '@angular/forms';
import { PicturesService } from '@gallery/services/pictures.service';

interface NewPictureForm {
  title: FormControl<string>;
  description: FormControl<string>;
  image: FormControl<File | null>;
}

@Component({
  selector: 'app-add-picture-page',
  imports: [ReactiveFormsModule],
  templateUrl: './add-picture-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddPicturePage {
  fb = inject(FormBuilder);
  picturesService = inject(PicturesService);

  newPictureForm: FormGroup<NewPictureForm> = this.fb.group({
    title: this.fb.control<string>('', {
      validators: Validators.required,
      nonNullable: true,
    }),
    description: this.fb.control<string>('', {
      validators: Validators.required,
      nonNullable: true,
    }),
    image: this.fb.control<null | File>(null, {
      validators: Validators.required,
    }),
  });

  previewUrl = signal<string | null>(null);

  isFormInvalid = computed(() => this.newPictureForm.invalid);
  isFormBeingSubmitted = computed(
    this.picturesService.pictureImageUploadAndCreationLoadingStatus()
  );

  isInvalidField(fieldName: string): boolean {
    const field = this.newPictureForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  onFileChange(event: Event) {
    const fileList = (event.target as HTMLInputElement).files;

    if (fileList && fileList.length > 0) {
      const file = fileList[0];
      this.newPictureForm.patchValue({ image: file });
      const imageURL = URL.createObjectURL(file);
      this.previewUrl.set(imageURL);
    }
  }

  onSubmit() {
    if (this.isFormInvalid()) {
      this.newPictureForm.markAllAsTouched();
      return;
    }

    const { title, description, image } = this.newPictureForm.value;
    if (!image || !title || !description) return;

    // primero subir la imanen
    this.picturesService.uploadPicture(image).subscribe({
      next: (response) => {
        const url = response;

        // despues crear el recurso de la imagen
        this.picturesService
          .createPicture({ title, url, description })
          .subscribe({
            next: (response) => {
              this.newPictureForm.reset({
                title: '',
                description: '',
                image: null,
              });
              this.previewUrl.set(null);
            },
            error: (error) => {
              console.error(error);
              // luego mostrar el error en la UI
            },
          });
      },
      error: (error) => {
        console.error(error);
        // luego mostrar el error en la UI
      },
    });
  }
}
