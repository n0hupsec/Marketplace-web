import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class VendorsService {

  private vendorsEndpoint = 'http://localhost:8080/api/proveedores';

  constructor(private http: HttpClient) { }

  getVendors(numberPage: number) {
    return this.http.get(this.vendorsEndpoint + '/page/' + numberPage)
                    .pipe(
                      map((res: any) => {
                        return res;
                      })
                    )
  }

  searchVendors(term: string) {
    return this.http.get(this.vendorsEndpoint + '/search/' + term)
                    .pipe(
                      map((res: any) => {
                        return res;
                      })
                    )
  }

  postVendor(vendor: any) {
    return this.http.post(this.vendorsEndpoint, vendor)
                    .pipe(
                      map((res: any) => {
                        return res;
                      })
                    )
  }

  getVendor(id: string) {
    return this.http.get(this.vendorsEndpoint + '/' + id)
                    .pipe(
                      map((res: any) => {
                        return res;
                      })
                    )
  }

  updateVendor(id: string, vendor: any) {
    return this.http.put(this.vendorsEndpoint + '/' + id, vendor)
                    .pipe(
                      map((res: any) => {
                        return res;
                      })
                    )
  }

  deleteVendor(id: string) {
    return this.http.delete(this.vendorsEndpoint + '/' + id)
                    .pipe(
                      map((res: any) => {
                        return res;
                      })
                    )
  }

}
