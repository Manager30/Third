

// function CalculateResult(){
//     let score = document.getElementById('score').value

//     console.log(score);

    
    
// }

// function GradeResult() {
//     let scoring = document.getElementById("scoring").value

//     if (scoring <= 30) {
//         console.log("f");
//         document.getElementById("creen").innerText = 'f'
//         document.getElementById("grader").innerText = '30'
        
//     } else if (scoring <= 40) {
//         console.log("e");
//         document.getElementById("creen").innerText = "e" 
//         document.getElementById("grader").innerText = "40"
        
//     }  else if (scoring <= 50) {
//         console.log("d");
//         document.getElementById("creen").innerText = "d" 
//         document.getElementById("grader").innerText = "50"
        
//     }  else if (scoring <= 60) {
//         console.log("c");
//         document.getElementById("creen").innerText = "c" 
//         document.getElementById("grader").innerText = "60"
        
//     }  else if (scoring <= 70) {
//         console.log("b");
//         document.getElementById("creen").innerText = "b" 
//         document.getElementById("grader").innerText = "70"
        
//     }  else if (scoring <= 80) {
//         console.log("a");
//         document.getElementById("creen").innerText = "q" 
//         document.getElementById("grader").innerText = "80"
        
//     }  else if (scoring <= 90) {
//         console.log("a+");
//         document.getElementById("creen").innerText = "a+" 
//         document.getElementById("grader").innerText = "90"
        
//     } 


// } 

// function CalculateResult() {
//     let score = document.getElementById('score').value

//     if (score <= 30) {
//         console.log("f");
//         document.getElementById('grade').innerText = 'f'
//         document.getElementById('result').innerText = "30"
        
//     } else if (score <= 40) {
//         console.log("e");
//         document.getElementById('grade').innerText = 'e'
//         document.getElementById('result').innerText = "40"
        
//     } else if (score <= 50) {
//         console.log("d");
//         document.getElementById('grade').innerText = 'd'
//         document.getElementById('result').innerText = "50"
        
//     } else if (score <= 60) {
//         console.log("c");
//         document.getElementById('grade').innerText = 'c'
//         document.getElementById('result').innerText = "60"
        
//     } else if (score <= 70) {
//         console.log("b");
//         document.getElementById('grade').innerText = 'b'
//         document.getElementById('result').innerText = "70"
//     } else if (score <= 80) {
//         document.getElementById('grade').innerText = 'a'
//         document.getElementById('result').innerText = "80"
//         console.log("A");
        
//     }
// }

// let list = []


// function addTodo(){
//     let item = document.getElementById('todo').value
//  list.push(item)
//  console.log(list);
//  document.getElementById('list').innerText = list
// }

// let list = []

// function AppendValue() {
//     let name = document.getElementById("student-name").value 
//     list.push(name)
//     console.log(list);
//     document.getElementById('list').innerText = list
// }

// function  AppendValue() {

//      let name = document.getElementById("student-name").value
//      console.log(name);
     

// }

// function AppendValue() {
//     let score = document.getElementById('score').value

//     if (score <= 30) {
//         console.log("f");
//         document.getElementById('student-id').innerText = 'f'
//         document.getElementById('student-id').innerText = "30"
        
//     } else if (score <= 40) {
//         console.log("e");
//         document.getElementById('student-id').innerText = 'e'
//         document.getElementById('student-id').innerText = "40"
        
//     } else if (score <= 50) {

//         console.log("d");
//         document.getElementById('student-id').innerText = 'd'
//         document.getElementById('result').innerText = "50"
        
//     } else if (score <= 60) {
//         console.log("c");
//         document.getElementById('grade').innerText = 'c'
//         document.getElementById('result').innerText = "60"
        
//     } else if (score <= 70) {
//         console.log("b");
//         document.getElementById('grade').innerText = 'b'
//         document.getElementById('result').innerText = "70"
//     } else if (score <= 80) {
//         document.getElementById('grade').innerText = 'a'
//         document.getElementById('result').innerText = "80"
//         console.log("A");
        
//     }
// }

// let lists = []  ``
// function calculateResult(){
//     let name = document.getElementById('student-name').value
//     let  score = document.getElementById('student-score').value
    
//     let grade = ''

//      if (score <= 30) { 
//         console.log("");
//         grade = "fair"

//      } else if (score <= 50) {
//         console.log("good");
//         grade = "good"
        
//      } else if (score <= 70)
//         console.log("Excellent");
//         grade = "Excellent"


        

//     console.log(grade);

//     let studentObjects = document.getElementById("student-name").value

//     lists.push(studentObjects)
//     console.log(lists);
    
    


//     let studentObject = {
//         name:name,
//         score:score,
//         grade:grade
//     }
    
//     console.log(studentObject);
//     console.log(lists);
let grade
let list = storedList || []

    function calculateResult() {
    let score = document.getElementById("student-score").value 
    let name = document.getElementById('student-name').value 
       console.log(score, name);

       if (score <= 30){
        console.log("poor");
        grade = 'poor'
        
       } else if (score <= 40){
        console.log("fair");
        grade = 'fair'
       } else if (score <= 50) {
        console.log("good");
        grade = 'good'
       } else if (score <= 60) {
        console.log("very good");
        grade = "very good"
       } else if (score <= 100) {
        console.log("excellent");
        grade = "excellent"
       }

       let student = {
        name:name,
        grade:grade,
        score:score,
       }

       list.push(student)
       console.log(list);

       let storedListString = localStorage.getItem('list')
       console.log(storedListString);
       

       document.getElementById('body').innerHTML = ''

       let newList = JSON.stringify(list)

       
       console.log(storedList);

       newList = JSON.parse(list)



       
    

    // console.log(newList);
    // console.log(JSON.parse(newList));
    

    // store

    localStorage.setItem('list', newList)

    document.getElementById("body").innerHTML = " "


    // retrieve
    
    let storeListString = localStorage.getItem('list')

    console.log(storeListString);

    let storedList = JSON.parse(storeListString)
    
    console.log(storedList);

    // store
    newList = JSON.parse(list)

    localStorage.getItem()
    
       

      //  for(let i = 0; i < list.length; i++){
        
      //       document.getElementById('body').innerHTML += `<tr>
      //       <td>${list[i].name}</td>
      //       <td>
      //       <input type="number" value=${list[i].score} min="0" max="100" placeholder="Score">
      //       </td>
      //       <td>${list[i].grade}<td/>
      //     </tr>`
      //  }

       for (let i = 0; i < list.length; i++) {
      document.getElementById("body").innerHTML += `<tr>
      <td>${list[i].name} </td>
      <td>
      <input type="number" value=${list[i].score} min="0" max="100" placeholder="Score">
      </td>
      <td>${list[i].grade} </td>
       </tr>`
    }
    }

    

// let grade;
// let list = []


// function calculateResult() {
//     let name = document.getElementById("student-name").value 
//     let score = document.getElementById("student-score").value
//     console.log(name,score);
    

//     if (score <=30) {
//         console.log("poor");
//         grade = "poor"
        
//     } else if (score <= 40) {
//         console.log("fair");
//         grade = "fair"
//     } else if (score <= 50) {
//         console.log("good"); 
//         grade = "good"
        
//     } else if (score <= 69) {
//         console.log("good");
//         grade = "good"
//     } else if (score <= 100) {
//         console.log("excellent");
//         grade = "excellent"
//     } else {
//         console.log("typoerr");
        
//     }

//     let student {
//         score:score,
//         name:name,
//         grade : grade,
//     }

//     list.push(student)
//     console.log(list);

// document.getElementById("body").innerHTML = ""
// for (let x = 0; x < list.length; x++) {
//     document.getElementById("body").innerHTML += `<tr>
//             <td>${list[i].name}</td>
//             <td><input type="number" min="0" max="100" placeholder="Score" value=${list[i].score}></td>
//             <td class="grade-box">${list[i].grade}</td>
//           </tr>`
    
// }     


// }

 