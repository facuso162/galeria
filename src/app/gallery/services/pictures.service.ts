import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { PicturesAPIResponse } from '@gallery/interfaces/picturesApiResponse.interface';
import { PicturesMapper } from '@gallery/mappers/pictures.mapper';
import { catchError, finalize, map, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PicturesService {
  private http = inject(HttpClient);
  private picturesLoading = signal<boolean>(false);

  getPictures(page: number) {
    this.picturesLoading.set(true);

    return this.http
      .get<PicturesAPIResponse>('http://localhost:3000/api/pictures', {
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
            PicturesMapper.PicturesApiResponseResultToPictureArray(results);

          return { pictures, hasNext };
        }),

        // manejar errores sin romper el flujo
        catchError((err) => {
          console.error(err);
          return throwError(() => new Error('Error cargando mas imagenes'));
        }),

        // finalize se ejecuta al completar o al fallar
        finalize(() => this.picturesLoading.set(false))
      );
  }

  picturesLoadingStatus() {
    return this.picturesLoading.asReadonly();
  }
}
