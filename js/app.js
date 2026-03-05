const projects = [
  {
    name: "Analytical Computing",
    url: "https://superate2014-my.sharepoint.com/:x:/g/personal/sergio_varela_hilasal_superate_org/IQAQPDbZok84TZrWpXs3e0uFAZSBxDUhRxtHLlnNMybJi8U?action=copy",
    questions: [
      "On the \"Assignments\" worksheet, in the \"Total\" column, create a conditional formatting rule using a formula. Format text in Gold, Accent 4, Bold Italic when the Total score is greater than the Passing Score in cell B29.",
      "On the \"Grades\" worksheet, in the \"Grade\" column, enter a formula to display a Letter Grade using the Grade Conversion table based on the Total column.",
      "On the \"Weighting\" worksheet, restrict data entry in cell B4 so that users can enter only whole numbers between 5 and 30. Display an input message explaining the allowed values and an error alert that prevents invalid entries.",
      "On the \"Exams\" worksheet, create a combo chart: Maximum and Minimum as Line with Markers on a secondary axis, and Total as Clustered Column. Use Student ID as the horizontal axis.",
      "On the \"Enrollment Analysis\" worksheet, rename the value field as Percentage and format it as a percentage."
    ]
  },
  {
    name: "First Up Consultants",
    url: "https://superate2014-my.sharepoint.com/:x:/g/personal/sergio_varela_hilasal_superate_org/IQAGFlk5BkjIQ5Df6D0-rTW7AaE2dBjJhXeFQ2yeBuWLzys?action=copy",
    questions: [
      "On the Consultans worksheet, create a custom number format in the Birth Month column to display only the day as text (e.g., Monday).",
      "On the Consultans worksheet, in cell J4, enter a formula that displays a list of names based on the Title in cell J3 and updates dynamically when the value in J3 changes.",
      "On the Billing worksheet, create a Histogram chart for Amount Payable with an Underflow bin of 800.",
      "On the Billing Analysis worksheet, in the PivotTable, create a calculated field named Total Profit that divides Project Cost from Amount Payable."
    ]
  },
  {
    name: "Cruise Bookings",
    url: "https://superate2014-my.sharepoint.com/:x:/g/personal/sergio_varela_hilasal_superate_org/IQAoZKHNW7jiQb7SSIyeoSw_Af0ai35qHEbvKHq7ltbSGPY?action=copy",
    questions: [
      "Ungroup the table data on the Reservations worksheet.",
      "Create a conditional formatting rule in the Excursions column that displays a green check icon when there is a number and no icon when there is not a number.",
      "Insert a PivotTable in cell A3 on the Payment Due worksheet showing Code and Cruise as rows and the total Balance for each Code."
    ]
  },
  {
    name: "Adventure Works Cycles",
    url: "https://superate2014-my.sharepoint.com/:x:/g/personal/sergio_varela_hilasal_superate_org/IQBCnyBxpSyeTK4mxOEmudmTAfE5Ru2dGr9Tb2IN8Q5h94g?action=copy",
    questions: [
      "Lock only cells F4:F10 on the Work Sites worksheet. Protect the worksheet with the password \"123\", allowing users to select and format cells.",
      "In cell C4 on the Loyalty worksheet, use the RANDARRAY function to randomly assign gift card amounts of 1000, 2000, or 3000 to customers.",
      "Use an appropriate function in cell K3 on the Inventory worksheet to determine the number of entries with Days to Build exceeding 2.",
      "Modify the formula in cell G3 on the Orders worksheet so it returns the total Quantity for records with a Due Date less than or equal to today's date."
    ]
  },
  {
    name: "Trey Research",
    url: "https://superate2014-my.sharepoint.com/:x:/g/personal/sergio_varela_hilasal_superate_org/IQCCmHXz64HARZawJBVFzVcaAWra3YmbwjzX-q-KENs6FzY?action=copy",
    questions: [
      "Protect the workbook structure using the password \"897\" so users cannot add, delete, move, rename, or hide worksheets.",
      "Restrict the Number column on the Juvenile Fish worksheet so that only whole numbers can be entered.",
      "Modify the conditional formatting rule applied to the Adult column on the Fish Survey worksheet by applying an Icon Sets style and reversing the icon order.",
      "In cell D104 on the Fish Survey worksheet, calculate the average number of Adult fish for records where Group Type is \"Pairs\" and Predators Nearby is \"Yes\". Ensure the formula continues to work as new data is added.",
      "Modify the PivotTable on the Predators Nearby worksheet by adding Reef Health to the Filters area and configuring it to show only value 5.",
      "Create a Bar of Pie PivotChart that displays the PivotTable data on the Hawaiian Islands worksheet."
    ]
  }
];

let currentIndex = 0;

const projectName = document.getElementById("projectName");
const questionList = document.getElementById("questionList");
const openExcelBtn = document.getElementById("openExcel");
const nextProjectBtn = document.getElementById("nextProject");

function loadProject() {
  const project = projects[currentIndex];
  projectName.textContent = project.name;
  questionList.innerHTML = "";

  project.questions.forEach(q => {
    const li = document.createElement("li");
    li.textContent = q;
    questionList.appendChild(li);
  });

  openExcelBtn.onclick = () => {
    window.open(project.url, "_blank");
  };
}

nextProjectBtn.addEventListener("click", () => {
  if (currentIndex < projects.length - 1) {
    currentIndex++;
    loadProject();
  } else {
    alert("Has finalizado todos los proyectos. Buen trabajo 💪📊");
  }
});

loadProject();