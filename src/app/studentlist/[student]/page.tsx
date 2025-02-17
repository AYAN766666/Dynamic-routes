"use client"







export default function Student_list( { params }: { params : {student: string} }) { 
     console.log(params) 
      
     
    return( 
    
        <div>
            <h1>Student  Detailst</h1> 
            
            <h3>Name :   {params.student} </h3>
        </div>
    )
}