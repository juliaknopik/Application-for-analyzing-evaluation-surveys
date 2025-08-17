import { HttpHeaders } from '@angular/common/http';

export class ConfigAPI {

  public static readonly headers = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
    }),
  };

}
