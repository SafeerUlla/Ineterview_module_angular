import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class InterviewService {
  private apiUrl = 'http://localhost:3000/api'; // Adjust the port as needed

  constructor(private http: HttpClient) {}

  saveApplicant(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/save`, data);
  }

  deleteApplicant(appId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete/${appId}`);
  }

  fetchApplicants(): Observable<any> {
    return this.http.get(`${this.apiUrl}/fetch`);
  }
}