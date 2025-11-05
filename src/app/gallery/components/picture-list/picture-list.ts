import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Picture } from '@gallery/interfaces/picture.interface';

@Component({
  selector: 'gallery-picture-list',
  imports: [],
  templateUrl: './picture-list.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PictureList {
  pictures = signal<Picture[]>([
    {
      id: 1,
      url: 'https://i.pinimg.com/736x/e0/4c/4c/e04c4c5a7ad5c5dac41f287aca7be6ec.jpg',
      title: 'Sunset',
      description: 'A beautiful sunset over the mountains.',
      creationDate: '5/11/2025',
    },
    {
      id: 2,
      url: 'https://i.pinimg.com/736x/64/d9/0b/64d90ba0f948f9ba0adc2ce6a12d3d4e.jpg',
      title: 'Sunset',
      description: 'A beautiful sunset over the mountains.',
      creationDate: '5/11/2025',
    },
    {
      id: 3,
      url: 'https://i.pinimg.com/474x/68/f9/d1/68f9d191c1a19b3df54158c93753d180.jpg',
      title: 'Sunset',
      description: 'A beautiful sunset over the mountains.',
      creationDate: '5/11/2025',
    },
    {
      id: 4,
      url: 'https://i.pinimg.com/736x/f9/5e/c8/f95ec88b7f01b9d189ee02f6ba106dfb.jpg',
      title: 'Sunset',
      description: 'A beautiful sunset over the mountains.',
      creationDate: '5/11/2025',
    },
    {
      id: 5,
      url: 'https://i.pinimg.com/1200x/53/02/2a/53022aeb02d7393c4b9ae666a7c6c1c4.jpg',
      title: 'Sunset',
      description: 'A beautiful sunset over the mountains.',
      creationDate: '5/11/2025',
    },
    {
      id: 6,
      url: 'https://i.pinimg.com/736x/aa/38/e6/aa38e675aedff3d91b32dbc7e04629aa.jpg',
      title: 'Sunset',
      description: 'A beautiful sunset over the mountains.',
      creationDate: '5/11/2025',
    },
    {
      id: 7,
      url: 'https://i.pinimg.com/1200x/58/2b/c3/582bc3ad97f0a267a77c2052648dd75f.jpg',
      title: 'Sunset',
      description: 'A beautiful sunset over the mountains.',
      creationDate: '5/11/2025',
    },
  ]);
}
