'use client'
import Editor from '@/components/notes-editor/editor'
import EditorHeader from '@/components/notes-editor/editor-header'
import { notesData } from '@/lib/notes'
import { NoteTag, SaveStatus } from '@/types'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'

const EditNotePage = () => {
  const { id } = useParams()

  const note = notesData.find((note) => note.id === id)


  const [title, setTitle] = useState(note?.title || "")
  const [tags, setTags] = useState<NoteTag[]>(note?.tags || []);
  const [content, setContent] = useState(note?.preview || "");
  const [status, setStatus] = useState<SaveStatus>('saved')
  const [isEditing, setIsEditing] = useState(false)

  const handleEdit = () => {
    setIsEditing(true);
  }

  const handleSave = () => {
    setStatus("saving");

    // temporary

    setTimeout(() => {
      setStatus("saved");
      setIsEditing(false);
    }, 1000);
  }
  return (
    <div className="">
      <EditorHeader
        status={status}
        isEditing={isEditing}
        onEdit={handleEdit}
        onSave={handleSave}
      />

      <Editor
        title={title}
        setTitle={setTitle}
        content={content}
        setContent={setContent}
        tags={tags}
        setTags={setTags}
        isEditing={isEditing}
      />        </div>
  )
}

export default EditNotePage
// refactor handleSave function 
