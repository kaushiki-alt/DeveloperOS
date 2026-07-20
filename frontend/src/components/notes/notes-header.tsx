import PageHeader from '../ui/page-header'
import { Button } from '../ui/button'
import { Plus } from 'lucide-react'
import { useRouter } from 'next/navigation'

const NotesHeader = () => {
    const router = useRouter()
    return (
        <section className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
            <PageHeader
                title="Notes"
                description="Capture, organize and revisit your ideas." />

            <Button className="rounded-md flex-1 w-full md:w-auto py-2 md:px-3 md:py-5 text-md font-medium shadow-lg shadow-primary/10 md:flex-none" onClick={() => router.push('/notes/new')}>
                <Plus className="" />
                New Note
            </Button>
        </section>
    )
}

export default NotesHeader
