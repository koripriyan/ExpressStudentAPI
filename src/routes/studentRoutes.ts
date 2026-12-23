import { Router } from "express";

const router = Router();

console.log("Student routes loaded");

// GET all students
router.get("/",
    (req, res) => {

       console.log("GET students route executed");

       res.json({
          message: "Get All students"
       });

    })

// GET student by ID

router.get("/:id", (req,res) => {

    const id = req.params.id;
    res.json({
       message: "Get Student By ID",
        studentId: id
    });
});

// Post Student
router.post("/", (req,res) => {

    res.json({
        message: "Create Student"
    });
});

// Put Student
router.put("/:id", (req,res) => {

    const id = req.params.id;

    res.json({
       message: "Update Student",
       studentId : id
    });
});

// Delete Student
router.delete("/:id" ,(req,res) =>{

    const id = req.params.id;

    res.json({
    message: "Delete Student",
    studId : id
    });

});

export default router;