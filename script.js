// Requirements for enrolling in the Web Development Course
         //ashik
// 1. Access to a computer.
// 2. Basic knowledge of HTML and CSS.
// 3. Successful completion of the HSC examination.
// 4. Commitment to completing the course. 


let hasComputer= prompt("Do you have access to a computer? (yes/no)");
let knowsHTMLCSS= prompt("Do you have basik knowledge of HTML and CSS? (yes/no)");
let passedHSC= prompt("Have you successfully passed your HSC exam? (yes/no)");
let committedToCourse= prompt("Are you fully committed to finishing the entire course? (yes/no)");

if (hasComputer === "yes"){
    if (knowsHTMLCSS === "yes"){
        if (passedHSC === "yes"){
            if (committedToCourse === "yes"){
            console.log("Congratulations! you are eligible for enrollment.");
            }
            else{
                console.log("Course commitment is mandatory.")
            }
        }
        else{
            console.log("HSC completion is required.")
        }
    }
    else{
        console.log("Knowledge of HTML/CSS is necessary.")
    }   
}
else{
    console.log("A computer is required for this course.")
}
