import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { DocumentService } from '../../services/document.service';
import { Document } from '../../models/document';

@Component({
  selector: 'app-documents',
  templateUrl: './documents.component.html',
  styleUrls: ['./documents.component.css']
})
export class DocumentsComponent implements OnInit {
  documents: Document[] = [];
  selectedFile: File | null = null;
  userId!: number;
  message = '';

  constructor(private authService: AuthService, private documentService: DocumentService) {}

  ngOnInit() {
    this.userId = this.authService.getUserId()!;
    this.loadDocuments();
  }

  loadDocuments() {
    this.documentService.getDocuments(this.userId).subscribe(docs => this.documents = docs);
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  uploadDocument() {
    if (!this.selectedFile) return;
    this.documentService.upload(this.userId, this.selectedFile).subscribe({
      next: () => {
        this.message = 'Uploaded successfully!';
        this.selectedFile = null;
        this.loadDocuments();
      },
      error: () => this.message = 'Upload failed.'
    });
  }

  deleteDocument(docId: number) {
    this.documentService.delete(docId).subscribe(() => this.loadDocuments());
  }
}
