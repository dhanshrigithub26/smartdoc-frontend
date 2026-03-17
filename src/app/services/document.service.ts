import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Document } from '../models/document';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class DocumentService {
  private baseUrl = `${environment.apiUrl}/api/documents`;

  constructor(private http: HttpClient) {}

  upload(userId: number, file: File): Observable<Document> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<Document>(`${this.baseUrl}/upload/${userId}`, formData);
  }

  getDocuments(userId: number): Observable<Document[]> {
    return this.http.get<Document[]>(`${this.baseUrl}/user/${userId}`);
  }

  delete(docId: number): Observable<string> {
    return this.http.delete(`${this.baseUrl}/${docId}`, { responseType: 'text' });
  }
}
