import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { NoteService } from '../../services/note.service';
import { Note } from '../../models/note';

@Component({
  selector: 'app-notes',
  templateUrl: './notes.component.html',
  styleUrls: ['./notes.component.css']
})
export class NotesComponent implements OnInit {
  notes: Note[] = [];
  title = '';
  content = '';
  userId!: number;

  constructor(private authService: AuthService, private noteService: NoteService) {}

  ngOnInit() {
    this.userId = this.authService.getUserId()!;
    this.loadNotes();
  }

  loadNotes() {
    this.noteService.getNotes(this.userId).subscribe(notes => this.notes = notes);
  }

  createNote() {
    if (!this.title || !this.content) return;
    this.noteService.createNote(this.userId, { title: this.title, content: this.content })
      .subscribe(() => {
        this.title = '';
        this.content = '';
        this.loadNotes();
      });
  }

  deleteNote(noteId: number) {
    this.noteService.deleteNote(noteId, this.userId).subscribe(() => this.loadNotes());
  }
}
