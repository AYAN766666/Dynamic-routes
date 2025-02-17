import Link from "next/link"

export default function Student_list() {
    return(
        <div>
            <h1>Student List</h1> 
            <ul>
               <Link  href="/studentlist/Aman" ><li>Aman</li>  </Link>
               <Link href="/studentlist/Ayan">  <li>Ayan</li> </Link>
            <Link href="/studentlist/Abbas"  >  <li>Abbas</li> </Link>
            <Link href="/studentlist/Alyan">    <li>Alyan</li> </Link>
            </ul>
        </div>
    )
}