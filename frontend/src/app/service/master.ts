import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

const BASE_URL:string = 'http://localhost:8000/api'; 

@Injectable({
  providedIn: 'root',
})
export class MasterService {
  private readonly http = inject(HttpClient);


  public get(relative_url:string, body:any) {
    let options:any = {};
    options.params = body;
    const url = `${BASE_URL}/${relative_url.trim()}`;
    return this.http.get(url, options);
  }

}
