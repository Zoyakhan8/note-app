import { useState, useEffect } from 'react';
import './Notes.css';
export const Notes = () => {
    const [notes, setNotes] = useState(() => {
        const saved = localStorage.getItem('notes');
        return saved ? JSON.parse(saved) : [];
    });
    useEffect(() => {
        localStorage.setItem('notes', JSON.stringify(notes));
    }, [notes]);
    const [title, setTitle] = useState('')
    const [note, setNote] = useState('')
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    const addNote = () => {
        const trimmedTitle = title.trim();
        const trimmedNote = note.trim();
        const existingNote = notes.find(note => note.title.toLowerCase() === trimmedTitle.toLowerCase());

        if (!isEditing && existingNote) {
            const confirmEdit = window.confirm("This title already exists. Do you want to edit the existing note?");
            if (confirmEdit) {
                setIsEditing(true);
                setEditId(existingNote.id);
                setNote(existingNote.content); // Load content to edit
                return;
            } else {
                return;
            }
        }

        if (isEditing) {
            setNotes(notes.map(note =>
                note.id === editId
                    ? { ...note, title: trimmedTitle, content: trimmedNote }
                    : note
            ));
            setIsEditing(false);
            setEditId(null);
            setTitle('');
            setNote('');
            return;
        } else {
            const newNote = {
                id: Date.now(),
                title: trimmedTitle,
                content: trimmedNote
            };

            setNotes([newNote, ...notes]);
            setTitle('');
            setNote('');
        }
    }
    const handleEdit = (id) => {
        const noteToEdit = notes.find(note => note.id === id);
        if (noteToEdit) {
            setIsEditing(true);
            setEditId(id);
            setTitle(noteToEdit.title);
            setNote(noteToEdit.content);
        }
    };


    const deleteNote = (id) => {
        const noteExists = notes.some(note => note.id === id)
        if (noteExists) {
            const confirmDelete = window.confirm("are you sure you want to delete")
            if (confirmDelete) {
                setNotes(notes.filter(note => note.id !== id))
                alert("successfully deleted!")
            }
        } else {
            alert("not found")
        }
    }
    const checkDuplicate = () => {
        return notes.some(note => note.title.trim().toLowerCase() === title.trim().toLowerCase());
    };

    return (
        <section className="container">
            <section className="form">
                <header>
                    <h1>MY NOTES APP</h1>
                </header>
                <div className="main">
                    <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} type="text" placeholder="enter your title" />
                    <input id="note" value={note} onChange={(e) => setNote(e.target.value)} type="text" placeholder="enter your note" />
                    <button id="add-note" onClick={addNote}> add note</button>
                </div>
            </section>
            <section className="display">
                <h1> DISPLAY</h1>
                <div className="grid">
                    {notes.map((note) => (
                        <div className="card" key={note.id}>
                            <h2 id='head'>{note.title}</h2>
                            <p id='about'>{note.content}</p>
                            <div className='actions'>
                                <button className='buttons' id='edits' onClick={() => handleEdit(note.id)}>Edit</button>
                                <button onClick={() => deleteNote(note.id)} className='buttons' id='deletes'> delete</button>
                            </div>
                        </div>

                    ))}
                </div>
            </section>
        </section>
    )
}