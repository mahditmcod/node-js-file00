const express=require('express');
// const pg=require('pg');
const pool=require('pg');

const app=express();


//
app.get("/student",GetStudents);
     async function  GetStudents (req,res){
         try {
         const result=await pool.query('SELECT * FROM student');
         res.json(result.rows)
 }
   catch (error)
     {
         res.status(500).json({ error: err.message });
     }

   }

app.get("/classes",Getclasses);
async function   Getclasses(req,res){
    try {
        const result=await pool.query('SELECT * FROM classes ');
        res.json(result.rows)
    }
    catch (error)
    {
        res.status(500).json({ error: err.message });
    }

}



app.post( "/student" ,poststudents)
async function poststudents (req,res) {
         try {
             const {students_id,first_name,last_name,score}=req.body;
             const result= await pool.query(`INSERT INTO student(students_id, first_name, last_name, score, title)  VALUES ($1, $2, $3, $4, $5)`,
                 [
                 req.body.students_id,
                     req.body.first_name,
                     req.body.last_name,
                     req.body.score,
                     req.body.title
                 ]
             );
             res.json(result.rows)
         }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
     }


app.post( "/classes" ,postclasses)
async function postclasses (req,res) {
    try {
        const {classes_id,classes_name,address,techer_classes}=req.body;
        const result= await pool.query(`INSERT INTO classes(classes_id,classes_name,address,techer_classes)  VALUES ($1, $2, $3, $4)`,
            [
                req.body.classes_id,
                req.body.classes_name,
                req.body.address,
                req.body.techer_classes
            ]
        );
        res.json(result.rows)
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
}



     app.put("/student",putstudents)
    async  function putstudents (req,res) {
        const {students_id,first_name,last_name,score,title}=req.body;
         try {
             const result = await  pool.query(`  UPDATE  student SET students_id=$1, first_name=$2, last_name=$3, score=$4, title=$5 WHERE  students_id=$1  AND first_name='Ali' AND  last_name='Ahmadi' AND score=18  AND title='web'`, [students_id, first_name, last_name, score, title  ]);
             res.json(result.rows)
         }
         catch (error) {
             res.status(500).json({ error: error.message });
         }

       }



app.put("/classes",putstudents)
async  function putstudents (req,res) {
    const {classes_id,classes_name,address,techer_classes}=req.body;
    try {
        const result = await  pool.query(`  UPDATE classes   SET classes_id=$1,classes_name=$2,address=$3,techer_classes=$4 WHERE classes_id=$3  AND classes_name='Computer Site' AND  address='Block B' AND techer_classes='Professor';`, [ classes_id,classes_name,address,techer_classes  ]);
        res.json(result.rows)
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }

}


       app.delete("/student/:id", deletestudents)
     async function  deletestudents(req,res){
         const students_id = parseInt(req.params.id);
        const result = await  pool.query(`  DELETE FROM student WHERE students_id=$1 `  ,[students_id] );
        res.json(result.rows)

     }

    app.delete("/classes/:id", deletestudents)
async function  deletestudents(req,res){
    const  classes_id= parseInt(req.params.id);
    const result = await  pool.query(`  DELETE FROM classes WHERE classes_id=$1 `  ,[classes_id] );
    res.json(result.rows)

   }






// app.get("/",getsport);
// function getsport (req,res) {
//     JSON.parse(task);
// }
app.listen(3000,'localhost',()=>console.log("the mesage err "))