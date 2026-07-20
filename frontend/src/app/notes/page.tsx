'use client'
import NotesGrid from '@/components/notes/notes-grid'
import NotesHeader from '@/components/notes/notes-header'
import NotesToolbar from '@/components/notes/notes-toolbar'
import { notesData } from '@/lib/notes'
import { useState } from 'react'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

const NotesPage = () => {
  const [notes, setNotes] = useState(notesData);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All Notes");
  const [sort, setSort] = useState("Newest");
  const [currentPage, setCurrentPage] = useState(1);

  const totalNotes = notes.length
  const NOTES_PER_PAGE = 8;
  const TOTAL_PAGES = Math.ceil(totalNotes / NOTES_PER_PAGE)
  const start_index = (currentPage - 1) * NOTES_PER_PAGE
  const end_index = (start_index + NOTES_PER_PAGE)

  const visibleNotes = notes.slice(start_index, end_index)

  const IncrementPage = () => {
    if (currentPage === TOTAL_PAGES) {
      return
    }
    setCurrentPage((page) => page + 1)
  }

  const DecrementPage = () => {
    if (currentPage === 1) {
      return
    }
    setCurrentPage((page) => page - 1)
  }

  const handleDelete = (id: string) => {
    setNotes(prev => prev.filter(note => note.id !== id));
  }

  return (
    <div className='flex flex-col gap-6'>

      <NotesHeader />
      <NotesToolbar view={view} onViewChange={setView} search={search} onSearchChange={setSearch} filter={filter} onFilterChange={setFilter} sort={sort} onSortChange={setSort} />
      <NotesGrid notes={visibleNotes} view={view} onDelete={handleDelete} />

      {TOTAL_PAGES > 1 &&
        <Pagination>
          <PaginationContent className="flex flex-wrap justify-center gap-2">
            <PaginationItem>
              <PaginationPrevious onClick={DecrementPage} aria-disabled={currentPage === 1} />
            </PaginationItem>
            {Array.from({ length: TOTAL_PAGES }, (_, i) => i + 1).map((page) => (
              <PaginationItem key={page}>
                <PaginationLink onClick={() => setCurrentPage(page)} isActive={currentPage === page}>{page}</PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext onClick={IncrementPage} aria-disabled={currentPage === TOTAL_PAGES} />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      }
    </div>
  )
}

export default NotesPage
