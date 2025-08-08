import { Input } from "./input";
import { Button } from "./button";
import { useState } from "react";
import { db } from "@/lib/firebase";
import { collection,addDoc,serverTimestamp } from "firebase/firestore";
import toast from "react-hot-toast"


const noteForm = () => {
  const [note, setNote] = useState("");
  const [load, setLoad] = useState(false);
  const handleSumbit = async () => {
    if (!note.trim()) {
        toast.error("please fill note")
    }else{
   setLoad(true);
    await addDoc(collection(db,'note'),{
        content:note,
        createAt:serverTimestamp()
    })
    setNote("");
    setLoad(false)
    toast.success("note added")
    }
 
  };
  return (
    <div className="space-y-2 ">
      <Input
        placeholder="Type your note..."
        value={note}
        maxLength={50}
        onChange={(e) => setNote(e.target.value)}
      />
      <div className="flex justify-between text-xs text-gray-500">
        <span>{note.length}/50</span>
      </div>
      <Button className="w-full mt-3" onClick={handleSumbit} disabled={load}>
       {load ? "saving..." : "Save note"}
      </Button>
    </div>
  );
};

export default noteForm;
