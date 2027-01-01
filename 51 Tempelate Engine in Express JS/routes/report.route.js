import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
    res.status(200).send(`<h1>report is working</h1>`);
})

router.get('/report', (req, res) => {
    // res.send("report")
    // res.render("report");

    // res.render("report", {name: "name"});
    
    // const student = {
    //     name: "jaggi",
    //     grade: "11th",
    //     stream: "science",
    // };
    // res.render("report", {student})

    const students = [
        { name: "jaggi", grade: "11th", stream: "science" },
        { name: "rahul", grade: "12th", stream: "commerce" },
        { name: "sita", grade: "10th", stream: "arts" },
    ];
    res.render("report", {students})
})

export const reportRouter = router;