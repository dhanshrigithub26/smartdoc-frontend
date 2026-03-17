import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Note } from '../models/note';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class NoteService {
  private baseUrl = `${environment.apiUrl}/api/notes`;

  constructor(private http: HttpClient) {}

  createNote(userId: number, note: Note): Observable<Note> {
    return this.http.post<Note>(`${this.baseUrl}/user/${userId}`, note);
  }

  getNotes(userId: number): Observable<Note[]> {
    return this.http.get<Note[]>(`${this.baseUrl}/user/${userId}`);
  }

  deleteNote(noteId: number, userId: number): Observable<string> {
    return this.http.delete(`${this.baseUrl}/${noteId}/user/${userId}`, { responseType: 'text' });
  }
}
