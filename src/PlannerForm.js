import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function PlannerForm() {
  const navigate = useNavigate();

  // --- 1. STATE ---
  const [examName, setExamName] = useState('');
  const [examDate, setExamDate] = useState('');
  const [hoursPerDay, setHoursPerDay] = useState(2);
  const [chapter, setChapter] = useState('');
  const [difficulty, setDifficulty] = useState('1'); 

  const [chapterList, setChapterList] = useState(() => {
    const localData = localStorage.getItem('savedSyllabus');
    return localData ? JSON.parse(localData) : [];
  });

  // --- 2. EFFECTS ---
  useEffect(() => {
    localStorage.setItem('savedSyllabus', JSON.stringify(chapterList));
  }, [chapterList]);

  // --- 3. FUNCTIONS ---
  const addChapter = () => {
    if (chapter.trim() === "") return;
    const newChapter = { id: Date.now(), name: chapter, diff: difficulty };
    setChapterList([...chapterList, newChapter]);
    setChapter(''); 
  };

  const deleteChapter = (id) => {
    setChapterList(chapterList.filter(item => item.id !== id));
  };

  const clearAll = () => {
    if(window.confirm("Delete entire syllabus?")) {
      setChapterList([]);
      localStorage.removeItem('savedSyllabus');
    }
  };

  const handleGenerate = (e) => {
    e.preventDefault();
    if (!examDate || chapterList.length === 0) {
      alert("Please enter a date and add chapters!");
      return;
    }

    const today = new Date();
    const exam = new Date(examDate);
    const diffDays = Math.ceil((exam - today) / (1000 * 60 * 60 * 24)); 

    if (diffDays <= 0) {
      alert("Exam date must be in the future!");
      return;
    }

    let totalPoints = 0;
    chapterList.forEach(ch => { totalPoints += parseInt(ch.diff); });

    const totalAvailableHours = diffDays * hoursPerDay;
    const hourPerPoint = totalAvailableHours / totalPoints;

    const calculatedSchedule = chapterList.map(ch => ({
      name: ch.name,
      hoursNeeded: (parseInt(ch.diff) * hourPerPoint).toFixed(1)
    }));

    // CRITICAL FIX: Passing 'daysRemaining' so WeeklyPlan can divide the hours
    navigate('/plan', { 
      state: { 
        schedule: calculatedSchedule, 
        examName: examName,
        daysRemaining: diffDays 
      } 
    });
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>📚 Syllabus Sprint</h2>
      <div style={styles.formSection}>
        <label style={styles.label}>Exam Name:</label>
        <input style={styles.input} type="text" placeholder="e.g. CAT 2027" value={examName} onChange={(e) => setExamName(e.target.value)} />
        <label style={styles.label}>Exam Date:</label>
        <input style={styles.input} type="date" value={examDate} onChange={(e) => setExamDate(e.target.value)} />
        <label style={styles.label}>Daily Study Hours:</label>
        <input style={styles.input} type="number" value={hoursPerDay} onChange={(e) => setHoursPerDay(e.target.value)} />
      </div>
      <hr style={styles.divider} />
      <div style={styles.chapterSection}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <h3>Add Topics</h3>
          {chapterList.length > 0 && <button onClick={clearAll} style={styles.clearBtn}>Clear All</button>}
        </div>
        <div style={styles.chapterInputRow}>
          <input style={{...styles.input, flex: 2}} type="text" placeholder="Chapter Name" value={chapter} onChange={(e) => setChapter(e.target.value)} />
          <select style={{...styles.input, flex: 1}} value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
            <option value="1">Easy</option>
            <option value="2">Medium</option>
            <option value="3">Hard</option>
          </select>
          <button type="button" onClick={addChapter} style={styles.addButton}>Add</button>
        </div>
      </div>
      <div style={styles.listSection}>
        <ul style={styles.list}>
          {chapterList.map((item) => (
            <li key={item.id} style={styles.listItem}>
              <span>{item.name} <span style={styles.badge}>{item.diff === '1' ? 'Easy' : item.diff === '2' ? 'Medium' : 'Hard'}</span></span>
              <button onClick={() => deleteChapter(item.id)} style={styles.deleteBtn}>✕</button>
            </li>
          ))}
        </ul>
      </div>
      <button onClick={handleGenerate} style={styles.generateButton}>Generate Aesthetic Plan →</button>
    </div>
  );
}

const styles = {
  container: { maxWidth: '550px', margin: '20px auto', padding: '25px', backgroundColor: '#ffffff', borderRadius: '15px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', fontFamily: 'Arial, sans-serif' },
  title: { textAlign: 'center', color: '#1a73e8' },
  formSection: { display: 'flex', flexDirection: 'column', gap: '5px' },
  label: { fontWeight: '600', fontSize: '13px', color: '#555', marginTop: '10px' },
  input: { padding: '12px', borderRadius: '8px', border: '1px solid #ddd' },
  divider: { margin: '25px 0', border: '0.5px solid #eee' },
  chapterSection: { marginTop: '10px' },
  chapterInputRow: { display: 'flex', gap: '8px' },
  addButton: { padding: '10px 20px', backgroundColor: '#34a853', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' },
  clearBtn: { backgroundColor: 'transparent', color: '#d93025', border: 'none', cursor: 'pointer', fontSize: '12px', textDecoration: 'underline' },
  listSection: { marginTop: '15px', maxHeight: '200px', overflowY: 'auto' },
  list: { listStyle: 'none', padding: 0 },
  listItem: { backgroundColor: '#f8f9fa', padding: '10px', marginBottom: '5px', borderRadius: '6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: '4px solid #34a853' },
  deleteBtn: { backgroundColor: 'transparent', border: 'none', color: '#888', cursor: 'pointer' },
  badge: { fontSize: '11px', backgroundColor: '#e8f0fe', color: '#1a73e8', padding: '2px 8px', borderRadius: '10px' },
  generateButton: { width: '100%', padding: '15px', backgroundColor: '#1a73e8', color: 'white', border: 'none', borderRadius: '10px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', marginTop: '15px' }
};

export default PlannerForm;