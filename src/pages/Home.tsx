import NoteList from "@/components/NoteList"
import NoteForm from "@/components/ui/noteForm"



const Home = () => {
  return (
    <div className='flex items-center justify-center px-8 py-8 bg-gray-100 min-w-lg mx-auto '>
       <div className='w-full'>
         <h1 className='text-3xl font-bold text-center mb-6'>Notenest</h1>
         <div className="p-6 rounded bg-white shadow-sm">
           <NoteForm/>
           <NoteList/>
         </div>
       </div>
    </div>
  )
}

export default Home