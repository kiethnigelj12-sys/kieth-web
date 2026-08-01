import {

    db,
    collection,
    addDoc,
    deleteDoc,
    doc,
    onSnapshot,
    query,
    orderBy,
    serverTimestamp
    
    } from "./firebase.js";
    
    
    
    
    
    // ===========================
    // FIRESTORE COLLECTION
    // ===========================
    
    
    const studentsCollection = collection(
        db,
        "students"
    );
    
    
    
    
    
    // ===========================
    // ELEMENTS
    // ===========================
    
    
    const form = document.getElementById(
        "studentForm"
    );
    
    
    const tableBody = document.getElementById(
        "tableBody"
    );
    
    
    
    const searchInput = document.getElementById(
        "search"
    );
    
    
    
    const studentCount =
    document.getElementById("studentCount");
    
    const passedCount =
    document.getElementById("passedCount");
    
    
    const failedCount =
    document.getElementById("failedCount");
    
    
    
    
    let studentsData = [];
    
    
    
    
    
    
    
    // ===========================
    // COURSE - SECTION DROPDOWN
    // ===========================
    
    
    
    const courseSelect =
    document.getElementById("course");
    
    
    const sectionSelect =
    document.getElementById("section");
    
    
    
    
    
    const sectionList = {
    
    
    BSIT:[
    
    "BSIT 1-A",
    "BSIT 1-B",
    "BSIT 2-A",
    "BSIT 2-B",
    "BSIT 3-A",
    "BSIT 3-B",
    "BSIT 4-A",
    "BSIT 4-B"
    
    ],
    
    
    
    BSCS:[
    
    "BSCS 1-A",
    "BSCS 1-B",
    "BSCS 2-A",
    "BSCS 2-B"
    
    ],
    
    
    
    
    BSBA:[
    
    "BSBA 1-A",
    "BSBA 1-B",
    "BSBA 2-A",
    "BSBA 2-B"
    
    ],
    
    
    
    
    BSED:[
    
    "BSED 1-A",
    "BSED 1-B",
    "BSED 2-A",
    "BSED 2-B",
    "BSED 3-A",
    "BSED 3-B",
    "BSED 4-A",
    "BSED 4-B"
    
    ],
    
    
    
    
    
    BEED:[
    
    "BEED 1-A",
    "BEED 1-B",
    "BEED 2-A",
    "BEED 2-B"
    
    ]
    
    
    };
    
    
    
    
    
    
    
    courseSelect.addEventListener(
    "change",
    ()=>{
    
    
    let selected =
    courseSelect.value;
    
    
    
    sectionSelect.innerHTML = `
    
    <option value="">
    
    Select Section
    
    </option>
    
    `;
    
    
    
    if(sectionList[selected]){
    
    
    sectionList[selected]
    .forEach(section=>{
    
    
    let option =
    document.createElement("option");
    
    
    option.value = section;
    
    
    option.textContent = section;
    
    
    
    sectionSelect.appendChild(option);
    
    
    
    });
    
    
    }
    
    
    });
    
    
    
    
    
    
    
    
    // ===========================
    // SAVE STUDENT
    // ===========================
    
    
    
    form.addEventListener(
    "submit",
    async(e)=>{
    
    
    e.preventDefault();
    
    
    
    
    let name =
    document.getElementById("name").value;
    
    
    
    let course =
    courseSelect.value;
    
    
    
    let section =
    sectionSelect.value;
    
    
    
    let quiz =
    Number(
    document.getElementById("quiz").value
    );
    
    
    
    let lab =
    Number(
    document.getElementById("lab").value
    );
    
    
    
    let assignment =
    Number(
    document.getElementById("assignment").value
    );
    
    
    
    let attendance =
    Number(
    document.getElementById("attendance").value
    );
    
    
    
    let exam =
    Number(
    document.getElementById("exam").value
    );
    
    
    
    
    
    
    // COMPUTATION
    
    
    let finalGrade =
    
    (quiz * 0.20)
    
    +
    
    (lab * 0.30)
    
    +
    
    (assignment * 0.10)
    
    +
    
    (attendance * 0.10)
    
    +
    
    (exam * 0.30);
    
    
    
    finalGrade =
    finalGrade.toFixed(2);
    
    
    
    
    
    let status =
    
    finalGrade >= 75
    
    ?
    
    "PASSED"
    
    :
    
    "FAILED";
    
    
    
    
    
    
    
    try{
    
    
    await addDoc(
    
    studentsCollection,
    
    {
    
    
    name,
    
    course,
    
    section,
    
    
    quiz,
    
    lab,
    
    assignment,
    
    attendance,
    
    exam,
    
    
    finalGrade,
    
    status,
    
    
    createdAt:
    serverTimestamp()
    
    
    }
    
    );
    
    
    
    
    alert(
    "Student Saved Successfully!"
    );
    
    
    
    form.reset();
    
    
    
    sectionSelect.innerHTML = `
    
    <option>
    
    Select Section
    
    </option>
    
    `;
    
    
    
    }
    
    
    
    catch(error){
    
    
    console.log(error);
    
    
    alert(
    "Error Saving Data"
    );
    
    
    }
    
    
    
    });
    
    
    
    
    
    
    
    
    
    // ===========================
    // DISPLAY DATA
    // ===========================
    
    
    const q = query(
    
    studentsCollection,
    
    orderBy(
    "createdAt",
    "desc"
    )
    
    );
    
    
    
    
    
    onSnapshot(
    q,
    (snapshot)=>{
    
    
    studentsData=[];
    
    
    
    snapshot.forEach(
    (item)=>{
    
    
    studentsData.push({
    
    id:item.id,
    
    ...item.data()
    
    });
    
    
    });
    
    
    
    displayStudents(
    studentsData
    );
    
    
    
    }
    
    );
    
    
    
    
    
    
    
    
    
    // ===========================
    // TABLE DISPLAY
    // ===========================
    
    
    function displayStudents(data){
    
    
    
    tableBody.innerHTML="";
    
    
    
    let passed=0;
    
    let failed=0;
    
    
    
    
    
    data.forEach(student=>{
    
    
    
    if(student.status==="PASSED")
    
    passed++;
    
    else
    
    failed++;
    
    
    
    
    
    let row =
    document.createElement("tr");
    
    
    
    
    row.innerHTML = `
    
    
    <td>
    
    ${student.name}
    
    </td>
    
    
    <td>
    
    ${student.course}
    
    </td>
    
    
    
    <td>
    
    ${student.section}
    
    </td>
    
    
    
    <td>
    
    ${student.finalGrade}
    
    </td>
    
    
    
    
    <td class="${
    student.status==="PASSED"
    
    ?
    
    "pass"
    
    :
    
    "fail"
    
    }">
    
    
    ${student.status}
    
    
    </td>
    
    
    
    <td>
    
    ${
    
    student.createdAt
    
    ?
    
    student.createdAt
    .toDate()
    .toLocaleDateString()
    
    :
    
    "Saving..."
    
    }
    
    </td>
    
    
    
    
    <td>
    
    
    <button
    
    class="deleteBtn"
    
    onclick="deleteStudent('${student.id}')">
    
    
    DELETE
    
    
    </button>
    
    
    
    </td>
    
    
    `;
    
    
    
    tableBody.appendChild(row);
    
    
    
    });
    
    
    
    
    
    studentCount.innerHTML =
    data.length;
    
    
    passedCount.innerHTML =
    passed;
    
    
    failedCount.innerHTML =
    failed;
    
    
    
    }
    
    
    
    
    
    
    
    
    
    // ===========================
    // DELETE
    // ===========================
    
    
    
    window.deleteStudent =
    async(id)=>{
    
    
    
    let confirmDelete =
    confirm(
    "Delete this record?"
    );
    
    
    
    if(confirmDelete){
    
    
    
    await deleteDoc(
    
    doc(
    db,
    "students",
    id
    )
    
    );
    
    
    
    }
    
    
    
    };
    
    
    
    
    
    
    
    
    
    // ===========================
    // SEARCH
    // ===========================
    
    
    
    searchInput.addEventListener(
    
    "keyup",
    
    ()=>{
    
    
    let keyword =
    
    searchInput.value
    .toLowerCase();
    
    
    
    
    let filtered =
    
    studentsData.filter(student=>
    
    
    student.name
    .toLowerCase()
    .includes(keyword)
    
    
    
    );
    
    
    
    displayStudents(filtered);
    
    
    
    }
    
    );