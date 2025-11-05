import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-picture-list',
  imports: [],
  templateUrl: './picture-list.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PictureList {}
