import { Picture } from '@gallery/interfaces/picture.interface';
  Result,

const API_BASE_URL = 'http://localhost:3000';

export class PicturesMapper {
  static GetPicturesApiResponseResultToPicture(result: Result): Picture {
    const picture: Picture = {
      id: result.id,
      url: `${API_BASE_URL}${result.url}`,
      title: result.title,
      description: result.description,
      creationDate: result.creationDate.toString(),
    };
    return picture;
  }

  static GetPicturesApiResponseResultToPictureArray(
    results: Result[]
  ): Picture[] {
    return results.map(this.GetPicturesApiResponseResultToPicture);
  }
  }
}
