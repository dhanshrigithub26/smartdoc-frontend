import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { DocumentService } from '../../services/document.service';
import { NoteService } from '../../services/note.service';
import { Document } from '../../models/document';
import { Note } from '../../models/note';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  user: any;
  documents: Document[] = [];
  notes: Note[] = [];
  noteTitle = '';
  noteContent = '';
  selectedFile: File | null = null;
  activeTab = 'documents';
  uploadMessage = '';

  constructor(
    private authService: AuthService,
    private documentService: DocumentService,
    private noteService: NoteService,
    private router: Router
  ) {}

  ngOnInit() {
    this.user = this.authService.getUser();
    if (!this.user) { this.router.navigate(['/login']); return; }
    this.loadDocuments();
    this.loadNotes();
  }

  loadDocuments() {
    this.documentService.getDocuments(this.user.id).subscribe(docs => this.documents = docs);
  }

  loadNotes() {
    this.noteService.getNotes(this.user.id).subscribe(notes => this.notes = notes);
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  uploadDocument() {
    if (!this.selectedFile) return;
    this.documentService.upload(this.user.id, this.selectedFile).subscribe({
      next: () => {
        this.uploadMessage = '✅ Uploaded successfully!';
        this.selectedFile = null;
        this.loadDocuments();
        setTimeout(() => this.uploadMessage = '', 3000);
      },
      error: () => this.uploadMessage = '❌ Upload failed.'
    });
  }

  deleteDocument(docId: number) {
    if (confirm('Delete this document?'))
      this.documentService.delete(docId).subscribe(() => this.loadDocuments());
  }

  createNote() {
    if (!this.noteTitle || !this.noteContent) return;
    this.noteService.createNote(this.user.id, {
      title: this.noteTitle, content: this.noteContent
    }).subscribe(() => {
      this.noteTitle = '';
      this.noteContent = '';
      this.loadNotes();
    });
  }

  deleteNote(noteId: number) {
    if (confirm('Delete this note?'))
      this.noteService.deleteNote(noteId, this.user.id).subscribe(() => this.loadNotes());
  }
}
