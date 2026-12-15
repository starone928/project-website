function getResult() {
  const hm = Number(document.getElementById("html").value);
  const cm = Number(document.getElementById("css").value);
  const jm = Number(document.getElementById("js").value);
  const bm = Number(document.getElementById("bs").value);

  const totalMarks = hm + cm + jm + bm;
  const averageMarks = totalMarks / 4;

  let grade;

  if (hm > 39 && cm > 39 && jm > 39 && bm > 39) {
    grade =
      averageMarks >= 90 ? "A+" :
      averageMarks >= 80 ? "A" :
      averageMarks >= 70 ? "B+" :
      averageMarks >= 60 ? "B" :
      averageMarks >= 50 ? "C" : "D";
  } else {
    grade = "Fail";
  }

  document.getElementById("total").value = `Total Marks: ${totalMarks}`;
  document.getElementById("average").value = `Average: ${averageMarks}`;
  document.getElementById("grade").value = `Grade: ${grade}`;
}