import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'myPipe',
})
export class MyPipePipe implements PipeTransform {
  transform(value: any): unknown {
    if (value !== null && value !== undefined && value !== '') {
      return value;
    } else {
      return 'N/A';
    }
  }
}
