'use client'
import Editor from '@/components/notes-editor/editor'
import EditorHeader from '@/components/notes-editor/editor-header'
import { NoteTag, SaveStatus } from '@/types'
import { useRouter } from 'next/navigation'
import { useState } from 'react'


const lorem = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum recusandae cumque consequuntur minus placeat. Eveniet quia aperiam quibusdam voluptates modi nam, harum laboriosam, totam temporibus ex repellat molestias beatae voluptas exercitationem non iure consequatur odio, vero quasi doloremque error. Sed!"

const NewNotePage = () => {
    const router = useRouter()
    const [title, setTitle] = useState('Developer OS')
    const [tags, setTags] = useState<NoteTag[]>([{
        id: "1",
        name: "React",
        category: "frontend",
    },]);
    const [content, setContent] = useState(lorem);
    const [status, setStatus] = useState<SaveStatus>('saved')
    const [isEditing, setIsEditing] = useState(true)

    const handleSave = () => {
        setStatus("saving");

        // temporary

        setTimeout(() => {
            setStatus("saved");
            router.push('/notes')
        }, 1000);
    }
    return (
        <div className="">
            <EditorHeader
                status={status}
                isEditing={isEditing}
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

export default NewNotePage
