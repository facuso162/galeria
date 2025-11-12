import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import {
  GetPicturesAPIResponse,
  PostPictureAPIResponse,
  UploadPictureImageAPIResponse,
} from '@gallery/interfaces/picturesApiResponse.interface';
import { PicturesMapper } from '@gallery/mappers/pictures.mapper';
import { catchError, finalize, map, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PicturesService {
  private http = inject(HttpClient);
  private picturesLoading = signal<boolean>(false);
  private pictureCreationLoading = signal<boolean>(false);
  private pictureImageUploadLoadig = signal<boolean>(false);

  picturesLoadingStatus() {
    return this.picturesLoading.asReadonly();
  }

  pictureCreationLoadingStatus() {
    return this.pictureCreationLoading.asReadonly();
  }

  pictureImageUploadLoadingStatus() {
    return this.pictureImageUploadLoadig.asReadonly();
  }

  pictureImageUploadAndCreationLoadingStatus() {
    return signal(
      this.pictureImageUploadLoadig() || this.pictureCreationLoading()
    ).asReadonly();
  }

  getPictures(page: number) {
    this.picturesLoading.set(true);

    return this.http
      .get<GetPicturesAPIResponse>('http://localhost:3000/api/pictures', {
        params: { page },
      })
      .pipe(
        // transformar la respuesta de API → array de Picture
        map((response) => {
          if (!response.success || !response.data)
            return { pictures: [], hasNext: false };

          const data = response.data;
          const results = data.results;
          const hasNext = data.hasNext;
          const pictures =
            PicturesMapper.GetPicturesApiResponseResultToPictureArray(results);

          return { pictures, hasNext };
        }),
        catchError((error) => {
          console.error(error);
          return throwError(() => new Error('Error cargando mas imagenes'));
        }),
        finalize(() => this.picturesLoading.set(false))
      );
  }

  uploadPicture(image: File) {
    this.pictureImageUploadLoadig.set(true);

    const formData = new FormData();
    formData.append('image', image);

    return this.http
      .post<UploadPictureImageAPIResponse>(
        'http://localhost:3000/api/pictures/upload',
        formData
      )
      .pipe(
        // transformar la respuesta de la API en una url
        map((response) => {
          if (!response.success || !response.data)
            throw new Error('Error subiendo la imagen');

          return response.data.url;
        }),
        catchError((error) => {
          console.error(error);
          return throwError(() => new Error('Error subiendo la imagen'));
        }),
        finalize(() => {
          this.pictureImageUploadLoadig.set(false);
        })
      );
  }

  createPicture(data: { title: string; description: string; url: string }) {
    this.pictureCreationLoading.set(true);

    return this.http
      .post<PostPictureAPIResponse>('http://localhost:3000/api/pictures', data)
      .pipe(
        // transformar la respuesta de la API en un objeto Picture
        map((response) => {
          if (!response.success || !response.data)
            throw new Error('Error creando la imagen');

          return PicturesMapper.PostPictureApiResponseToPicture(response.data);
        }),
        catchError((error) => {
          console.error(error);
          return throwError(() => new Error('Error creando la imagen'));
        }),
        finalize(() => {
          this.pictureCreationLoading.set(false);
        })
      );
  }
}
