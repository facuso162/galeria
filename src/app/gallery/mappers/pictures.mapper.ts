import { Picture } from '@gallery/interfaces/picture.interface';
import {
  Result,
  PostPictureAPIResponseData,
} from '@gallery/interfaces/picturesApiResponse.interface';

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

  static PostPictureApiResponseToPicture(
    data: PostPictureAPIResponseData
  ): Picture {
    const picture: Picture = {
      id: data.id,
      url: data.url,
      title: data.title,
      description: data.description,
      creationDate: data.creationDate,
    };
    return picture;
  }
}
