import "./App.css";

function App() {
  const timetable = {
    Monday: ["Maths", "Physics", "Chemistry", "Lunch", "English", "Lab"],
    Tuesday: ["Biology", "Maths", "Computer Sci", "Lunch", "Physics", "Sports"],
    Wednesday: ["Chemistry", "English", "Maths", "Lunch", "Lab", "Library"],
    Thursday: ["Physics", "Biology", "Computer Sci", "Lunch", "Maths", "Seminar"],
    Friday: ["English", "Chemistry", "Physics", "Lunch", "Computer Sci", "Sports"],
  };

  const periods = [
    "9:00–10:00",
    "10:00–11:00",
    "11:00–12:00",
    "12:00–1:00",
    "1:00–2:00",
    "2:00–3:00",
  ];

  return (
    <div className="container">
      <h1>University Weekly Timetable</h1>

      <table>
        <thead>
          <tr>
            <th>Day / Time</th>
            {periods.map((time, index) => (
              <th key={index}>{time}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {Object.keys(timetable).map((day, index) => (
            <tr key={index}>
              <td className="day">{day}</td>
              {timetable[day].map((subject, i) => (
                <td key={i}>{subject}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
